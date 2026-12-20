// Imports the Google Drive folder "Punto Garaje Assets" (downloaded and unzipped) into assets/.
// Usage: npm run assets -- "/path/to/Punto Garaje Assets"
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { spawnSync } from 'node:child_process';
import * as C from '../content.mjs';
import { slug, isVideo } from '../lib.mjs';
const rootDir = process.argv[2];
if (!rootDir || !fs.existsSync(rootDir)) { console.error('Usage: npm run assets -- "<path to Punto Garaje Assets folder>"'); process.exit(1); }
const out = (...p) => path.join('assets', ...p);
const mk = d => fs.mkdirSync(d, { recursive: true });
const find = rel => { const f = path.join(rootDir, rel); return fs.existsSync(f) ? f : null; };
let ok = 0, miss = [];
async function img(src, name, maxFull = 2400) {
  mk(out('img', 'full'));
  await sharp(src).resize({ width: 900, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out('img', name + '.webp'));
  await sharp(src).resize({ width: maxFull, withoutEnlargement: true }).webp({ quality: 88 }).toFile(out('img', 'full', name + '.webp'));
}

// Thumbnail for a reel: one frame taken about 30% into the video, saved as assets/img/poster-<name>.webp
async function makePoster(video, name) {
  try {
    const d = parseFloat(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]).stdout.toString()) || 2;
    const jpg = out('img', 'poster-tmp.jpg'); mk(out('img'));
    const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(d * 0.3), '-i', video, '-frames:v', '1', '-vf', 'scale=720:-2', jpg]);
    if (r.status === 0) { await sharp(jpg).webp({ quality: 74 }).toFile(out('img', 'poster-' + name + '.webp')); fs.unlinkSync(jpg); }
  } catch (e) { console.warn('No thumbnail for', name); }
}
const items = [...C.PENETRON_MEDIA, ...C.ACUATEC_MEDIA, ...C.BIOQUICK_MEDIA, ...C.MC_MEDIA, ...C.PROJECTS.flatMap(p => p.media), ...C.EXHIBITIONS.flatMap(x => x.media), ...C.PLAYGROUND.media];
for (const it of items) for (const f of it.f) {
  const src = find(f); if (!src) { miss.push(f); continue; }
  if (isVideo(f)) { mk(out('video')); const dest = out('video', slug(f) + '.mp4'); const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', src, '-vf', "scale='min(1080,iw)':-2", '-c:v', 'libx264', '-preset', 'medium', '-crf', '27', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', dest]); if (r.status !== 0) { console.warn('ffmpeg not available, copying video as is: ' + f); fs.copyFileSync(src, dest); } await makePoster(dest, slug(f)); const mb = fs.statSync(src).size / 1048576; if (mb > 90) console.warn(`Large video (${mb.toFixed(0)} MB): ${f}. GitHub blocks files over 100 MB; compress it or host it elsewhere.`); }
  else await img(src, slug(f));
  ok++;
}
// brand logos (drip effect, logos, favicons)
const brandDir = 'Punto Garaje Brand Logo';
if (fs.existsSync(path.join(rootDir, brandDir))) { mk(out('brand')); for (const f of fs.readdirSync(path.join(rootDir, brandDir))) if (f.endsWith('.svg')) { fs.copyFileSync(path.join(rootDir, brandDir, f), out('brand', f.toLowerCase().replace(/\s+/g, '-'))); ok++; } }
// profile photos and resume
for (const [f, n] of [['Dorothy_Profile_Punto Garaje.png', 'profile'], ['Dorothy_Graduation Photo.png', 'grad']]) { const s = find(f); if (s) { await img(s, n, 1600); fs.renameSync(out('img', 'full', n + '.webp'), out('img', n + '.webp')); ok++; } else miss.push(f); }
const r = find(C.RESUME); if (r) { mk(out('resume')); fs.copyFileSync(r, out('resume', C.RESUME)); ok++; } else miss.push(C.RESUME);
console.log(`Imported ${ok} files.`); if (miss.length) console.log('Not found (skipped):\n - ' + miss.join('\n - '));
console.log('Now run: npm run build');
