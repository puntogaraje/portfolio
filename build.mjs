// Static site generator. Run: node build.mjs   (add --preview for a single-file preview)
import fs from 'node:fs';
import path from 'node:path';
import * as C from './content.mjs';
import { slug } from './lib.mjs';
const { SITE, EMAIL, FORM_ENDPOINT, OWNER, TITLE, LOCATION, RESUME, SUMMARY, PROJECTS, EXHIBITIONS, PLAYGROUND, PILLARS, SERVICES, FLOW, PRINCIPLES, JOBS, EDU, SKILLS, TOOLS } = C;
const PREVIEW = process.argv.includes('--preview');
const OUT = PREVIEW ? 'dist-preview' : '.';
let root = '';
const U = p => PREVIEW ? (p === '/' ? '#' : '#' + p.split('/').filter(Boolean).pop()) : (root || './') + p.slice(1);
const A = f => root + 'assets/' + f;
const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const has = f => fs.existsSync(f);
const BR = n => has('assets/brand/' + n);
const purl = p => '/work/' + p.slug + '/';
const eurl = x => x.slug === 'playground' ? '/playground/' : '/exhibitions/' + x.slug + '/';
const P = s => PROJECTS.find(p => p.slug === s);
const O = '#ff9000', B = '#342d1f', CR = '#ffefdd';

// ---------- visuals ----------
const DRIP = 'M0 0H1200V18C1140 18 1150 62 1118 62S1100 20 1040 20S980 48 950 48S920 18 840 18S790 70 760 70S730 22 640 22S600 52 570 52S540 20 450 20S400 66 370 66S340 24 260 24S210 54 180 54S140 20 60 20S20 18 0 18Z';
const dripData = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="${DRIP}"/></svg>`);
// Drip transition: hangs from the section above in that section's own color (uses the brand Drip Effect.svg once imported).
const drip = color => { const [, y, , h] = VB['drip-effect.svg']; return `<span class="dp${BR('drip-effect.svg') ? ' real' : ''}" style="--dc:${color}${BR('drip-effect.svg') ? `;--dms:auto calc(var(--dh)*${(3750 / h).toFixed(3)});--dmp:left calc(var(--dh)*${(-y / h).toFixed(3)})` : ''}" aria-hidden="true"></span>`; };
const PAL = [[O, B], ['#789B85', CR], ['#E8C94A', B], [B, O], [CR, B]];
const art = (l, n = 0) => { const [a, b] = PAL[n % 5]; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" class="w-full h-full" role="img" aria-label="${e(l)} (placeholder)" preserveAspectRatio="xMidYMid slice"><rect width="400" height="400" fill="${a}"/><circle cx="${120 + (n * 47) % 160}" cy="170" r="${60 + (n % 5) * 7}" fill="${b}"/><path d="M400 400V180Q310 210 260 400Z" fill="${b}" opacity=".35"/><text x="20" y="46" font-family="Georgia,serif" font-style="italic" font-size="26" fill="${b}">${e(l).slice(0, 30)}</text></svg>`; };
const artURI = (l, n) => 'data:image/svg+xml;utf8,' + encodeURIComponent(art(l, n));
const BAT = (st = '') => `<svg class="bat spk" style="${st}" viewBox="0 0 64 28" aria-hidden="true"><use href="#bat"/></svg>`;
const CAR = `<svg viewBox="0 0 200 120" aria-hidden="true"><ellipse cx="100" cy="112" rx="90" ry="6" fill="#000a"/><rect x="34" y="8" width="132" height="52" rx="22" fill="#c96a00"/><path d="M50 16h100l8 38H42z" fill="#211c14"/><path d="M58 22h84l5 26H53z" fill="#2c3a44"/><rect x="14" y="48" width="172" height="52" rx="16" fill="${O}"/><rect class="tail" x="22" y="58" width="34" height="14" rx="5" fill="#ff3b2f"/><rect class="tail" x="144" y="58" width="34" height="14" rx="5" fill="#ff3b2f"/><rect x="72" y="70" width="56" height="18" rx="3" fill="${CR}"/><text x="100" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="${B}">PG-001</text><rect x="22" y="96" width="30" height="18" rx="4" fill="#0b0805"/><rect x="148" y="96" width="30" height="18" rx="4" fill="#0b0805"/></svg>`;
const VB = JSON.parse(fs.readFileSync('scripts/brand-viewboxes.json', 'utf8'));
// Canva exports sit on a 3750px square canvas; crop to the artwork with CSS so the original files stay untouched.
const brand = (file, alt, cls = '') => { const [x, y, w, h, W = 3750] = VB[file]; return `<span class="lg ${cls}" role="img" aria-label="${alt}" style="--ar:${(w / h).toFixed(3)};--iw:${(W / w * 100).toFixed(2)}%;--il:${(-x / w * 100).toFixed(2)}%;--it:${(-y / h * 100).toFixed(2)}%"><img src="${A('brand/' + file)}" alt=""></span>`; };
const wordmark = (cls = '') => BR('horizontal-orange.svg') ? brand('horizontal-orange.svg', 'Punto Garaje', cls) : `<span class="logo-t ${cls}">Punto Garaje</span>`;

// ---------- media ----------
const MD = {};
const thumbF = f => 'img/' + slug(f) + '.webp', fullF = f => 'img/full/' + slug(f) + '.webp', vidF = f => 'video/' + slug(f) + '.mp4';
const base = f => path.basename(f).replace(/\.[a-z0-9]+$/i, '');
const mpath = f => A('media/' + f.split('/').map(encodeURIComponent).join('/'));
const srcFor = (f, full) => has('assets/' + (full ? fullF(f) : thumbF(f))) ? A(full ? fullF(f) : thumbF(f)) : mpath(f);
const FB = "this.onerror=null;this.src=this.dataset.fb;this.parentNode.classList.add('ph')";
const mediaHTML = (ps, items, cls = 'shelf') => {
  const figs = items.map((it, i) => {
    const id = ps + '-' + i, n = it.f.length, f0 = it.f[0];
    const slides = it.f.map((f, k) => ({ src: srcFor(f), full: srcFor(f, true), fb: artURI(base(f), i + k), alt: it.t + (n > 1 ? `, slide ${k + 1} of ${n}` : '') }));
    MD[id] = { t: it.t, k: it.k || '', page: it.page || '', hook: it.hook || '', cap: it.cap || '', cta: it.cta || '', tags: it.tags || '', slides };
    if (it.v) {
      const src = has('assets/' + vidF(f0)) ? A(vidF(f0)) : mpath(f0); MD[id].v = src; MD[id].poster = has('assets/img/poster-' + slug(f0) + '.webp') ? A('img/poster-' + slug(f0) + '.webp') : '';
      return `<figure class="md"><div class="vid" data-md="${id}" role="button" tabindex="0" aria-label="Play video with sound: ${e(it.t)}">${has('assets/img/poster-' + slug(f0) + '.webp') ? `<img class="pst" src="${A('img/poster-' + slug(f0) + '.webp')}" alt="" loading="lazy" decoding="async" width="720" height="900">` : `<div class="vph">${art(base(f0), i)}</div>`}<video muted loop playsinline preload="none" src="${src}" onerror="this.remove()"></video><span class="pl2" aria-hidden="true">▶</span></div><figcaption><b>${e(it.t)}</b><small>${e(it.k || 'Video')} · hover to preview, click for sound</small></figcaption></figure>`;
    }
    return `<figure class="md"><div class="stack" data-md="${id}" role="button" tabindex="0" aria-label="Open ${e(it.t)}${n > 1 ? ` (${n} slides)` : ''} in full resolution">${slides.slice(0, 4).map((s, k) => `<img class="s" data-k="${k}" style="--i:${k}" src="${s.src}" data-fb="${s.fb}" onerror="${FB}" alt="${k ? '' : e(s.alt)}" loading="lazy" decoding="async" width="600" height="600">`).join('')}${n > 1 ? `<span class="cnt2">${n}</span>` : ''}</div><figcaption><b>${e(it.t)}</b><small>${e(it.k || '')}${n > 1 ? ` · ${n} slides` : ''}</small></figcaption></figure>`;
  }).join('');
  return `<div class="${cls}">${figs}</div>`;
};
const mdScript = () => { const s = `<script type="application/json" class="md">${JSON.stringify(MD).replace(/</g, '\\u003c')}</script>`; for (const k in MD) delete MD[k]; return s; };
const pend = t => `<div class="pend2"><span class="ser text-2xl">Still parked</span><span>${e(t)}</span></div>`;

// ---------- shared pieces ----------
const wrap = (inner, cls = '', id = '') => `<section ${id ? `id="${id}" ` : ''}class="${cls}"><div class="mx-auto max-w-[1200px] px-4 md:px-8 py-16 md:py-24">${inner}</div></section>`;
const h2 = (t, cls = '') => `<h2 class="ser text-[clamp(1.7rem,1rem+2.4vw,2.9rem)] leading-[1.08] ${cls}">${t}</h2>`;
const btn = (href, t, cls = 'btn') => `<a class="${cls}" href="${href}">${t}</a>`;
const NAV = [['/', 'The Garage', 'Entrance'], ['/garage/', 'Creative Vault', 'Explore the work'], ['/services/', 'What We Work On', 'Services'], ['/about/', 'Meet the Maker', 'About']];
const header = cur => `<header class="hd"><div class="bar"><a class="logo" href="${U('/')}">${wordmark()}</a><nav id="nav" aria-label="Primary">${NAV.map(([h, n, s]) => `<a href="${U(h)}"${cur === h ? ' aria-current="page"' : ''}><span>${n}</span><small>${s}</small></a>`).join('')}<a class="navcta" href="${U('/contact/')}"${cur === '/contact/' ? ' aria-current="page"' : ''}><span>Pull Into the Garage</span><small>Contact</small></a></nav><button id="mb" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div></header>`;
const footer = () => `<footer class="ft"><div class="mx-auto max-w-[1200px] px-4 md:px-8 py-12"><p class="ser text-[clamp(1.8rem,1rem+3vw,3.2rem)] leading-[1.05]">Ideas in motion.<br><span class="text-pk">End of parking.</span></p><div class="mt-8 grid md:grid-cols-2 gap-8 text-sm"><div><p class="font-bold">Punto Garaje®</p><p class="mt-1"><a class="lnk2" href="mailto:${EMAIL}">${EMAIL}</a></p><p class="mt-1 opacity-80">${LOCATION}</p></div><div class="md:text-right"><p>${NAV.map(([h, n]) => `<a class="lnk2 mr-4" href="${U(h)}">${n}</a>`).join('')}<a class="lnk2" href="${U('/work/')}">Flat work list</a></p><button id="sp" type="button" class="pill mt-4" aria-pressed="true">Spooky touches: on</button><p class="mt-4 opacity-70">© ${new Date().getFullYear()} ${OWNER}</p></div></div></div></footer>`;
const BATSYM = `<svg width="0" height="0" class="absolute" aria-hidden="true"><symbol id="bat" viewBox="0 0 64 28"><path d="M32 14C26 4 14 4 2 10C10 10 12 16 18 20C22 16 26 16 32 24C38 16 42 16 46 20C52 16 54 10 62 10C50 4 38 4 32 14ZM29 11l1-6 2 3 2-3 1 6z"/></symbol></svg>`;
const lbDialog = `<dialog id="lb" aria-label="Media viewer"><div class="lbm"><button type="button" id="lbx">Close ✕</button><div class="lbs"><button type="button" id="lbp" aria-label="Previous">‹</button><div id="lbv"></div><button type="button" id="lbn" aria-label="Next">›</button></div><div id="lbt"></div><aside id="lbc"></aside></div></dialog>`;
const dl = facts => `<dl class="grid sm:grid-cols-2 gap-x-10 gap-y-4 mt-8 max-w-4xl">${facts.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd class="mt-1">${e(v)}</dd></div>`).join('')}</dl>`;
const stats = (m, cls = 'stg') => `<div class="${cls}">${m.map(([v, l, n]) => `<div class="stc"><p class="ser big">${v}</p><p class="font-bold mt-1">${e(l)}</p>${n ? `<p class="text-sm opacity-80">${e(n)}</p>` : ''}</div>`).join('')}</div>`;
const prCards = () => `<div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">${PRINCIPLES.map(([a, b], i) => `<div class="pr pr${i}"><h3 class="ser text-2xl">${a}</h3><p class="mt-6 text-sm">${b}</p></div>`).join('')}</div>`;
const projCard = p => `<a class="pc" href="${U(purl(p))}"><div class="pcv" style="background:${p.c}">${art(p.title, p.id.slice(-1))}</div><div class="p-5"><p class="mono">${p.id} · ${e(p.group)}</p><h3 class="ser text-2xl mt-1">${e(p.title)}</h3><p class="mt-2 text-sm">${e(p.card)}</p><span class="lnk">Open file</span></div></a>`;
const profileImg = (which = 'profile') => {
  const proc = 'img/' + (which === 'grad' ? 'grad' : 'profile') + '.webp', orig = which === 'grad' ? 'Dorothy_Graduation Photo.png' : 'Dorothy_Profile_Punto Garaje.png';
  const src = has('assets/' + proc) ? A(proc) : mpath(orig);
  const ph = "this.replaceWith(Object.assign(document.createElement('div'),{className:'ph-img',textContent:'Photo coming soon'}))";
  const fb = which === 'profile' && has('assets/img/portrait.jpg') ? `this.onerror=null;this.src='${A('img/portrait.jpg')}'` : ph;
  return `<img src="${src}" alt="${which === 'grad' ? 'Dorothy at her graduation, in cap and gown' : 'Portrait of ' + OWNER}" width="700" height="826" loading="lazy" onerror="${fb}">`;
};
const resumeBtn = (txt, cls = 'btn') => has('assets/resume/' + RESUME) ? btn(A('resume/' + RESUME), txt, cls) : `<a class="${cls}" data-resume hidden href="${mpath(RESUME)}">${txt}</a>`;

// ---------- 3D garage ----------
const FL = 260, WY = FL - 250;
// [slug, x, z, rotation, width, height, depth]
const BOXES = [['penetron-ph', -405, -120, 7, 220, 145, 140], ['acuatec', -135, -120, -3, 220, 145, 140], ['bioquick', 135, -120, 3, 220, 145, 140], ['markets-choice', 405, -120, -7, 220, 145, 140], ['pup-campus-journalists', -270, -520, 5, 220, 145, 140], ['lynxir', 0, -520, 0, 220, 145, 140]];
const pl = (cls, x, y, z, w, h, inner = '', o = {}) => `<div class="pl ${cls}" style="--x:${x}px;--y:${y}px;--z:${z}px;--w:${w}px;--h:${h}px;--ry:${o.ry || 0}deg;--rx:${o.rx || 0}deg">${inner}</div>`;
const plA = (cls, x, y, z, w, h, href, label, inner, ry) => `<a class="pl ${cls}" href="${href}" data-walk data-x="${x}" data-z="${z}" aria-label="${e(label)}" style="--x:${x}px;--y:${y}px;--z:${z}px;--w:${w}px;--h:${h}px;--ry:${ry}deg">${inner}</a>`;
const toolbox = ([s, x, z, r, w, h, d], href, title, c, c2, sub, id) => `<a class="bx" href="${href}" data-walk data-x="${x}" data-z="${z}" aria-label="Open ${e(title)}" style="--x:${x}px;--y:${FL - h / 2}px;--z:${z}px;--ry:${r}deg;--w:${w}px;--h0:${h}px;--d:${d}px;--c:${c};--c2:${c2}"><span class="body"><b class="fc f"><i class="drw d1"><i class="pull"></i></i><i class="drw d2"><i class="pull"></i></i><span class="plate">${e(title)}</span></b><b class="fc b"></b><b class="fc l"></b><b class="fc r"></b><b class="fc t tray"></b></span><span class="hinge"><span class="lid"><b class="fc f"><i class="latch"></i><span class="idn">${id}</span></b><b class="fc b"></b><b class="fc l"></b><b class="fc r"></b><b class="fc t"><i class="hdl"></i></b><b class="fc u"></b></span></span><span class="bb"><span class="lbl">${e(title)}<small>${e(sub)}</small></span></span></a>`;

const spr = (svg, x, y, z, w, h, ry = 0, cls = '') => `<div class="pl spr ${cls}" aria-hidden="true" style="--x:${x}px;--y:${y}px;--z:${z}px;--w:${w}px;--h:${h}px;--ry:${ry}deg;--rx:0deg">${svg}</div>`;
// static 3D crate / cabinet / bench cube. up = height above the floor of the cube's base
const cu = (x, z, r, w, h, d, c, c2, kind = '', up = 0, front = '') => `<div class="cu ${kind}" aria-hidden="true" style="--x:${x}px;--y:${FL - up - h / 2}px;--z:${z}px;--ry:${r}deg;--w:${w}px;--h:${h}px;--d:${d}px;--c:${c};--c2:${c2}"><b class="fc f">${front}</b><b class="fc b"></b><b class="fc l"></b><b class="fc r"></b><b class="fc t"></b></div>`;
const CRM = '#ffefdd', ORG = '#ff9000', BRN = '#342d1f', DK = '#211c14';
const SV = {
  mat: `<svg viewBox="0 0 1150 640"><rect x="10" y="10" width="1130" height="620" rx="26" fill="${DK}" stroke="${ORG}" stroke-width="10"/><rect x="40" y="40" width="1070" height="560" rx="14" fill="none" stroke="#ffefdd33" stroke-width="3" stroke-dasharray="22 16"/><text x="575" y="560" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="64" fill="${ORG}">Blacc Studio</text><text x="575" y="598" text-anchor="middle" font-family="sans-serif" font-size="26" fill="${CRM}" opacity=".8">Penetron PH · Acuatec · BioQuick · Markets’ Choice</text></svg>`,
  peg: `<svg viewBox="0 0 420 250"><rect width="420" height="250" rx="8" fill="#2a2418" stroke="${BRN}" stroke-width="8"/><g fill="#000" opacity=".5">${Array.from({ length: 70 }, (_, i) => `<circle cx="${14 + (i % 14) * 30}" cy="${14 + Math.floor(i / 14) * 46}" r="3"/>`).join('')}</g><g fill="none" stroke="${CRM}" stroke-width="7" stroke-linecap="round"><path d="M50 50v120"/><path d="M130 60v110"/><circle cx="130" cy="50" r="16"/><path d="M200 50l30 120M230 50l-30 120"/><path d="M290 60v110"/><path d="M340 50q30 40 0 120"/></g><rect x="30" y="38" width="42" height="24" rx="4" fill="${ORG}"/><rect x="280" y="170" width="20" height="40" rx="4" fill="${ORG}"/><rect x="190" y="180" width="50" height="14" rx="4" fill="${ORG}"/></svg>`,
  peg2: `<svg viewBox="0 0 380 200"><rect width="380" height="200" rx="8" fill="#2a2418" stroke="${BRN}" stroke-width="8"/><g fill="#000" opacity=".5">${Array.from({ length: 52 }, (_, i) => `<circle cx="${14 + (i % 13) * 29}" cy="${16 + Math.floor(i / 13) * 52}" r="3"/>`).join('')}</g><g fill="none" stroke="${CRM}" stroke-width="7" stroke-linecap="round"><path d="M60 40v110M30 40h60"/><path d="M150 40v120"/><circle cx="150" cy="40" r="14"/><path d="M220 36l-6 124M250 36l6 124"/><path d="M320 40v100"/></g><rect x="38" y="30" width="44" height="22" rx="4" fill="${ORG}"/><rect x="306" y="136" width="28" height="30" rx="4" fill="${ORG}"/></svg>`,
  shelf: `<svg viewBox="0 0 300 300"><rect x="6" y="6" width="288" height="288" fill="none" stroke="${DK}" stroke-width="12"/>${[96, 196, 290].map(y => `<rect x="6" y="${y - 10}" width="288" height="12" fill="#8a6a43"/>`).join('')}<g><rect x="26" y="50" width="34" height="46" rx="4" fill="${ORG}"/><rect x="66" y="40" width="30" height="56" rx="4" fill="${CRM}"/><rect x="104" y="56" width="40" height="40" rx="4" fill="#789B85"/><rect x="170" y="36" width="22" height="60" rx="10" fill="#E8C94A"/><rect x="204" y="46" width="30" height="50" rx="4" fill="${ORG}"/><rect x="246" y="60" width="32" height="36" rx="4" fill="${CRM}"/><rect x="30" y="140" width="70" height="56" rx="4" fill="#8a6a43"/><rect x="112" y="150" width="40" height="46" rx="4" fill="${ORG}"/><rect x="170" y="130" width="100" height="66" rx="4" fill="${BRN}" stroke="${ORG}" stroke-width="4"/><circle cx="60" cy="248" r="34" fill="${DK}"/><circle cx="60" cy="248" r="12" fill="#555"/><rect x="130" y="226" width="60" height="64" rx="4" fill="${ORG}"/><rect x="204" y="240" width="76" height="50" rx="4" fill="${CRM}"/></g></svg>`,
  ladder: `<svg viewBox="0 0 110 300"><g stroke="#8a6a43" stroke-width="9" fill="none"><path d="M20 4v292M90 4v292"/></g><g stroke="#b88a52" stroke-width="7">${Array.from({ length: 9 }, (_, i) => `<path d="M20 ${34 + i * 30}h70"/>`).join('')}</g></svg>`,
  string: `<svg viewBox="0 0 1900 110"><path d="M0 14Q475 110 950 14T1900 14" fill="none" stroke="${DK}" stroke-width="4"/>${Array.from({ length: 24 }, (_, i) => { const x = 40 + i * 78, y = 14 + Math.sin(i / 23 * Math.PI * 2) * 0 + 44 * Math.sin(Math.PI * ((x % 950) / 950)); return `<circle cx="${x}" cy="${y + 8}" r="9" fill="${i % 3 ? ORG : CRM}"/><circle cx="${x}" cy="${y + 8}" r="20" fill="${i % 3 ? ORG : CRM}" opacity=".18"/>`; }).join('')}</svg>`,
  win: `<svg viewBox="0 0 220 100"><rect width="220" height="100" rx="6" fill="#1b2230" stroke="${DK}" stroke-width="8"/><circle cx="170" cy="30" r="16" fill="#ffe9b8"/><circle cx="170" cy="30" r="34" fill="#ffe9b8" opacity=".15"/><path d="M110 4v92M4 50h212" stroke="${DK}" stroke-width="6"/></svg>`,
  tire: `<svg viewBox="0 0 170 170"><circle cx="85" cy="85" r="80" fill="#15110c"/><circle cx="85" cy="85" r="52" fill="#2c261c"/><circle cx="85" cy="85" r="30" fill="#8a8274"/><circle cx="85" cy="85" r="12" fill="#2c261c"/></svg>`,
  lamp: `<svg viewBox="0 0 90 120"><path d="M20 112h50" stroke="${DK}" stroke-width="10" stroke-linecap="round"/><path d="M45 108L30 60l30-30" fill="none" stroke="${CRM}" stroke-width="6"/><path d="M48 14l34 20-30 18z" fill="${ORG}"/><path d="M60 50l22-14" stroke="#ffe9b8" stroke-width="10" opacity=".5"/></svg>`,
  cans: `<svg viewBox="0 0 90 80"><rect x="4" y="30" width="34" height="46" rx="4" fill="${ORG}"/><rect x="44" y="20" width="38" height="56" rx="4" fill="${CRM}"/><rect x="4" y="38" width="34" height="8" fill="${BRN}"/><rect x="44" y="30" width="38" height="8" fill="${ORG}"/></svg>`,
  mirror: `<svg viewBox="0 0 140 190"><ellipse cx="70" cy="95" rx="64" ry="88" fill="#8fa3ad" stroke="${DK}" stroke-width="10"/><path d="M34 60q12-30 40-34" stroke="#fff" stroke-width="6" fill="none" opacity=".6"/></svg>`,
  clock: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="${CRM}" stroke="${DK}" stroke-width="7"/><path d="M50 50V22M50 50l22 12" stroke="${DK}" stroke-width="5" stroke-linecap="round"/></svg>`,
  barrel: `<svg viewBox="0 0 110 160"><rect x="6" y="4" width="98" height="152" rx="16" fill="${BRN}"/><rect x="6" y="38" width="98" height="10" fill="${DK}"/><rect x="6" y="110" width="98" height="10" fill="${DK}"/><rect x="6" y="64" width="98" height="30" fill="${ORG}"/><path d="M6 20h98" stroke="#ffffff33" stroke-width="3"/></svg>`,
  stack: `<svg viewBox="0 0 150 140"><ellipse cx="75" cy="120" rx="70" ry="16" fill="#15110c"/><ellipse cx="75" cy="86" rx="70" ry="16" fill="#1c1812"/><ellipse cx="75" cy="52" rx="70" ry="16" fill="#241f17"/><ellipse cx="75" cy="52" rx="40" ry="8" fill="#6d665a"/><rect x="5" y="52" width="140" height="68" fill="#15110c" opacity=".9"/></svg>`,
  cone: `<svg viewBox="0 0 60 80"><path d="M30 4L54 70H6z" fill="${ORG}"/><path d="M20 40h20l3 12H17z" fill="${CRM}"/><rect x="2" y="68" width="56" height="10" rx="3" fill="${DK}"/></svg>`,
  pend: `<svg viewBox="0 0 100 130"><path d="M50 0v40" stroke="${DK}" stroke-width="4"/><path d="M14 90Q50 30 86 90z" fill="${ORG}" stroke="${DK}" stroke-width="5"/><ellipse cx="50" cy="92" rx="36" ry="9" fill="#ffefdd"/><ellipse cx="50" cy="104" rx="34" ry="18" fill="#ffe9b8" opacity=".25"/></svg>`,
  pump: `<svg viewBox="0 0 60 56"><path d="M30 6q4-6 9-4" stroke="#6a8a3a" stroke-width="4" fill="none"/><ellipse cx="30" cy="32" rx="26" ry="22" fill="${ORG}"/><path d="M16 26l8 4-8 4zM44 26l-8 4 8 4zM18 42q12 8 24 0l-4-3-4 3-4-3-4 3-4-3z" fill="${BRN}"/></svg>`,
  ghost: `<svg viewBox="0 0 110 150"><path d="M10 140V60Q10 8 55 8t45 52v80l-15-14-15 14-15-14-15 14-15-14z" fill="${CRM}"/><circle cx="40" cy="62" r="8" fill="${DK}"/><circle cx="70" cy="62" r="8" fill="${DK}"/><ellipse cx="55" cy="90" rx="9" ry="12" fill="${DK}"/></svg>`,
  web: `<svg viewBox="0 0 150 150" fill="none" stroke="${CRM}" stroke-opacity=".5"><path d="M0 0L150 150M0 0L75 150M0 0L150 75M0 0L150 0M0 0L0 150M20 0Q30 30 0 20M50 0Q70 70 0 50M90 0Q110 110 0 90"/></svg>`
};

// solid link slab (sign / door) and n-sided prisms (barrels, tires, cans, lamp shades)
const cuA = (href, label, x, z, r, w, h, d, c, c2, up, front) => `<a class="cu link" href="${href}" data-walk data-x="${x}" data-z="${z}" aria-label="${e(label)}" style="--x:${x}px;--y:${FL - up - h / 2}px;--z:${z}px;--ry:${r}deg;--w:${w}px;--h:${h}px;--d:${d}px;--c:${c};--c2:${c2}"><b class="fc f">${front}</b><b class="fc b"></b><b class="fc l"></b><b class="fc r"></b><b class="fc t"></b></a>`;
const prism = (x, z, n, R, h, c, up = 0) => {
  const side = 2 * R * Math.sin(Math.PI / n), ap = R * Math.cos(Math.PI / n);
  const poly = Array.from({ length: n }, (_, k) => { const t = 2 * Math.PI * k / n + Math.PI / n; return `${(50 + 50 * Math.sin(t)).toFixed(1)}% ${(50 + 50 * Math.cos(t)).toFixed(1)}%`; }).join(',');
  return `<div class="pz" aria-hidden="true" style="--x:${x}px;--y:${FL - up - h / 2}px;--z:${z}px;--w:${side.toFixed(1)}px;--h:${h}px;--ap:${ap.toFixed(1)}px;--R:${R}px;--c:${c};--poly:polygon(${poly})">${Array.from({ length: n }, (_, i) => `<b class="pf" style="--a:${(360 / n * i).toFixed(1)}deg"></b>`).join('')}<b class="cap"></b></div>`;
};
const pumpkin = (x, z, up, k = 1) => prism(x, z, 10, 36 * k, 52 * k, ORG, up) + cu(x, z, 0, 8 * k, 12 * k, 8 * k, '#6a8a3a', '#3d5220', '', up + 52 * k - 2) + spr(SV.pump.replace(/<path d="M30 6[^>]*\/>/, '').replace(/<ellipse[^>]*\/>/, ''), x, FL - up - 26 * k, z + 37 * k, 40 * k, 36 * k, 0, 'spk');
const garage = () => {
  const boxes = BOXES.map(b => { const p = P(b[0]); return toolbox(b, U(purl(p)), p.title, p.c, p.c === B ? O : B, p.group, p.id); }).join('')
    + toolbox(['playground', 270, -520, -5, 220, 145, 140], U('/playground/'), 'The Design Playground', O, B, 'Personal concept work', 'PG-PLAY');
  const slabTxt = (a, b, c = '') => `<span class="mono">${a}</span><b class="ser">${b}</b>${c ? `<small>${c}</small>` : ''}`;
  const ex = EXHIBITIONS.map((x, i) => cuA(U(eurl(x)), 'Exhibition: ' + x.title, -470 + i * 470, -992, 0, 320, 240, 14, '#ffefdd', '#342d1f', 190, slabTxt('Exhibition', e(x.title), 'Selected works'))).join('');
  // tiles keep every plane small, which avoids browsers dropping huge 3D layers while the camera moves
  const tiles = [];
  for (const cx of [-570, -190, 190, 570]) { for (const cz of [-820, -460, -100]) tiles.push(pl('flr', cx, FL, cz, 380, 360, '', { rx: 90 })); tiles.push(pl('wl back', cx, WY, -1000, 380, 520, '')); }
  const world = [
    tiles.join(''),
    pl('neonp', 0, FL - 455, -996, 640, 120, `<div class="neon">${BR('horizontal-orange.svg') ? brand('horizontal-orange.svg', 'Punto Garaje', 'neonlg') : '<span class="ser">Punto Garaje</span>'}</div>`),
    pl('pool', 0, FL - 8, -300, 1300, 800, '', { rx: 90 }),
    pl('mat', 0, FL - 16, -330, 1000, 560, SV.mat, { rx: 90 }),
    ex,
    spr(SV.string, 0, FL - 495, -988, 1450, 90), spr(SV.mirror, 640, FL - 330, -986, 120, 160), spr(SV.clock, -640, FL - 400, -986, 90, 90),
    // ceiling beams with pendant lamps (solid)
    cu(0, -320, 0, 1520, 34, 34, '#211c14', '#000', '', 470), cu(0, -760, 0, 1520, 34, 34, '#211c14', '#000', '', 470),
    [[-600, -320], [600, -320]].map(([x, z]) => cu(x, z, 0, 6, 50, 6, '#ffefdd', '#ffefdd', '', 424) + prism(x, z, 8, 42, 30, ORG, 396) + prism(x, z, 8, 18, 8, '#ffe9b8', 390)).join(''),
    // left: workbench, tool board, bench props, tires, barrels, contact sign
    cu(-630, -835, 90, 300, 115, 140, '#5a4630', '#2f2518', 'crate'), cu(-630, -835, 90, 320, 14, 156, '#8a6a43', '#3d2f1c', '', 115),
    cu(-722, -835, 90, 300, 190, 14, '#2a2418', '#342d1f', 'board', 130, SV.peg2),
    prism(-640, -740, 8, 18, 8, DK, 129), cu(-640, -740, 0, 6, 70, 6, CRM, CRM, '', 137), cu(-632, -740, 0, 44, 20, 28, ORG, '#7a3d05', '', 200),
    prism(-620, -940, 10, 17, 36, ORG, 129), prism(-580, -955, 10, 17, 30, CRM, 129), pumpkin(-640, -880, 129, .8),
    prism(-690, -200, 10, 46, 126, BRN), prism(-690, -200, 10, 47.5, 30, ORG, 40), prism(-600, -130, 10, 46, 126, BRN), prism(-600, -130, 10, 47.5, 30, ORG, 40),
    [0, 30, 60].map(u => prism(-690, -300, 14, 56, 30, '#15110c', u)).join('') + prism(-690, -300, 14, 26, 3, '#8a8274', 90),
    cu(-650, -480, 78, 16, 72, 16, '#342d1f', '#211c14', ''), cuA(U('/contact/'), 'Pull Into the Garage: contact', -650, -480, 78, 210, 140, 16, '#ff9000', '#342d1f', 70, slabTxt('Front desk', 'Pull Into the Garage', 'Contact')),
    // right: tool cabinet, shelf locker, crates, door sign
    cu(660, -720, -90, 170, 250, 130, '#d97b00', '#7a3d05', 'cab'), cu(660, -720, -90, 185, 14, 145, '#ffefdd', '#b9a58c', '', 250),
    cu(705, -905, -90, 150, 250, 60, '#342d1f', '#211c14', 'board', 0, SV.shelf),
    cu(560, -940, 0, 120, 100, 120, '#8a6a43', '#3d2f1c', 'crate'), cu(560, -940, 12, 110, 90, 110, '#8a6a43', '#3d2f1c', 'crate', 100), cu(440, -950, 0, 100, 90, 100, '#8a6a43', '#3d2f1c', 'crate'),
    cu(690, -440, -75, 16, 70, 16, '#342d1f', '#211c14', ''), cuA(U('/about/'), 'Meet the Maker', 690, -440, -75, 190, 300, 18, '#342d1f', '#ff9000', 0, slabTxt('Door', 'Meet the Maker')),
    // cones
    [[-720, -60], [720, -60]].map(([x, z]) => cu(x, z, 0, 54, 6, 54, DK, DK, '') + prism(x, z, 8, 19, 36, ORG, 6) + prism(x, z, 8, 11, 26, ORG, 42) + prism(x, z, 8, 17, 8, CRM, 22)).join(''),
    // halloween
    pumpkin(-250, 20, 0, 1), spr(SV.ghost, 560, FL - 100, -980, 110, 150, 0, 'spk'), spr(SV.web, -740, FL - 470, -992, 150, 150, 0, 'spk'), spr(SV.web, 740, FL - 470, -992, 150, 150, 0, 'spk'),
    `<div class="spk"><div class="orbit" style="--x:0px;--y:${FL - 430}px;--z:-500px"><svg class="ob" viewBox="0 0 64 28" aria-hidden="true"><use href="#bat"/></svg></div></div>`,
    `<div class="spd3 spk" style="--x:330px;--z:-300px" aria-hidden="true"></div>`, boxes].join('');
  return `<section class="gx" aria-label="Interactive garage"><div class="vp" id="vp"><div id="world">${world}</div></div>
<div class="hud"><p id="hint">Hover a toolbox to lift its lid. Click or tap to step up to it.</p><a class="pill hudl" href="${U('/work/')}">Flat list instead</a></div>
<nav class="sr-only" aria-label="Case studies and exhibitions">${PROJECTS.map(p => `<a href="${U(purl(p))}">${e(p.title)}</a>`).join('')}${EXHIBITIONS.map(x => `<a href="${U(eurl(x))}">${e(x.title)}</a>`).join('')}<a href="${U('/playground/')}">The Design Playground</a></nav></section>`;
};

// ---------- pages ----------
const home = () => `
<section class="hero" aria-labelledby="h1"><div class="scene"><div class="stars"></div><div class="moon"></div>${BAT('top:20%;--d:19s')}${BAT('top:33%;--d:27s;--w:-9s;width:26px')}
<svg class="web spk" viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true"><path d="M100 0L0 0M100 0L0 30M100 0L10 70M100 0L40 100M100 0L100 100M18 0Q40 30 0 30M40 0Q60 50 10 70M66 0Q80 70 40 100"/></svg>
<div class="hcopy"><p class="mono">${OWNER}<span class="hidden md:inline"> · ${TITLE}</span></p><h1 id="h1" class="ser">Don’t just park that thought.<br>Build something with it.</h1><p class="lead">A creative vault of brand identities, visual stories, digital campaigns, and ideas brought to life.</p><div class="flex flex-wrap items-center gap-3 mt-6"><a id="park" class="btn" href="${U('/garage/')}">Step inside the garage</a><a class="btn2" href="${U('/contact/')}">Let’s talk</a></div></div>
<div class="fac"><div class="roof"></div><svg class="pump2 spk" viewBox="0 0 60 56" aria-hidden="true"><path d="M30 6q4-6 9-4" stroke="#6a8a3a" stroke-width="4" fill="none"/><ellipse cx="30" cy="32" rx="26" ry="22" fill="${O}"/><path class="flick" d="M16 26l8 4-8 4zM44 26l-8 4 8 4zM18 42q12 8 24 0l-4-3-4 3-4-3-4 3-4-3z" fill="${B}"/></svg><div class="sign flick">${BR('long-horizontal-orange.svg') ? brand('long-horizontal-orange.svg', 'Punto Garaje', 'signimg') : wordmark('signimg')}</div><div class="dr"><div id="glow"><i style="background:${O};height:36px"></i><i style="background:#789B85;height:48px"></i><i style="background:#E8C94A;height:32px"></i></div><div id="rdoor"></div></div></div>
<div class="road"><i style="--o:-1"></i><i style="--o:1"></i></div><div id="car">${CAR}</div></div>${drip(B)}</section>
${wrap(`<div class="grid md:grid-cols-[1fr_1.1fr] gap-8 md:gap-14 items-start"><div>${h2('The garage is where ideas get built.')}</div><div class="space-y-5 text-lg"><p>${SUMMARY}</p><p>I turn ideas into identities, stories into visuals, and content into meaningful brand experiences.</p></div></div>`, 'pt-drip')}
${wrap(`${h2('A few ideas that made it out of the garage.', 'max-w-3xl')}<div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">${[P('penetron-ph'), P('acuatec'), P('bioquick'), P('lynxir')].map(projCard).join('')}</div><p class="mt-8">${btn(U('/garage/'), 'Walk into the Creative Vault', 'btn3')}</p>`, 'alt')}
<section class="orng">${wrap(`${h2('Proof, with context.', 'max-w-3xl')}${stats(P('penetron-ph').metrics, 'stg stg2 mt-10')}<p class="mono mt-5 max-w-2xl">${P('penetron-ph').metricNote} <a class="lnk2" href="${U('/work/penetron-ph/')}">Read the case study</a>.</p>`)}${drip(O)}</section>
${wrap(`${h2('Four principles on the garage wall.')}${prCards()}`, 'pt-drip')}
${wrap(`<div class="grid md:grid-cols-[320px_1fr] gap-10 items-center"><div class="arch">${profileImg()}</div><div><p class="mono">Meet the maker</p>${h2('Behind every good idea is someone willing to build it.', 'mt-2')}<p class="mt-5 text-lg max-w-xl">I’m a multidisciplinary creative with a background in Literary and Cultural Studies. I use AI to streamline my work, and I’m building a system that makes content calendars and client approvals easier. I don’t just make things look good. I make sure they make a point.</p><p class="mt-6">${btn(U('/about/'), 'Read the full story')}</p></div></div>`, 'dk')}
${wrap(`<div class="text-center"><h2 class="ser text-[clamp(1.9rem,1rem+3.6vw,3.8rem)] leading-[1.02]">Got an idea?<br>Let’s get it out of the parking lot.</h2><p class="mt-5 text-lg">For creative collaborations, professional opportunities, and projects worth building.</p><p class="mt-8 flex flex-wrap justify-center gap-3">${btn(U('/contact/'), 'Pull into the garage')}<a class="btn3" href="mailto:${EMAIL}">${EMAIL}</a></p></div>`)}`;

const work = () => `
<section class="dk pgh"><div class="mx-auto max-w-[1200px] px-4 md:px-8 pt-32 pb-14"><p class="mono">The Creative Vault · flat list</p><h1 class="hh">Case studies, in order.</h1><p class="mt-4 max-w-xl text-lg">The same work as the garage, as a plain list. Prefer to wander? <a class="lnk2" href="${U('/garage/')}">Walk into the garage</a>.</p></div></section>
${wrap(['Blacc Studio', 'Campus', 'Creator branding'].map(g => `<h2 class="ser text-3xl mt-12 first:mt-0">${g === 'Campus' ? 'PUP Campus Journalists' : g === 'Creator branding' ? 'Lynxir' : g}</h2><div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">${PROJECTS.filter(p => p.group === g).map(projCard).join('')}</div>`).join('') + `<h2 class="ser text-3xl mt-16">Exhibitions of selected works</h2><p class="mt-2">Not case studies, just work on the wall.</p><div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">${EXHIBITIONS.map(x => `<a class="pc" href="${U(eurl(x))}"><div class="p-5"><p class="mono">Exhibition</p><h3 class="ser text-2xl mt-1">${e(x.title)}</h3><p class="mt-2 text-sm">${e(x.sub)}</p></div></a>`).join('')}<a class="pc" href="${U('/playground/')}"><div class="p-5"><p class="mono">Personal work</p><h3 class="ser text-2xl mt-1">${e(PLAYGROUND.title)}</h3><p class="mt-2 text-sm">${e(PLAYGROUND.sub)}</p></div></a></div>`)}`;

const projBody = p => {
  const nx = P(p.next), feed = p.slug === 'penetron-ph';
  const media = p.media.length ? (feed ? `<div class="fbar"><i class="av"></i><div><b>Penetron Philippines</b><small>Mock feed · first slide of each post</small></div></div>${mediaHTML(p.slug, p.media, 'shelf feed')}` : mediaHTML(p.slug, p.media)) : pend('Work for this project is on its way to the vault.');
  return `<article><header class="dk pgh"><div class="mx-auto max-w-[1200px] px-4 md:px-8 pt-28 pb-14"><nav aria-label="Breadcrumb" class="text-sm"><a class="lnk2" href="${U('/garage/')}">The Creative Vault</a> / <span>${e(p.title)}</span></nav><p class="mono mt-6">${p.id} · ${e(p.group)}${p.period ? ' · ' + e(p.period) : ''}</p><h1 class="hh">${e(p.title)}</h1><p class="mt-3 text-xl max-w-2xl">${e(p.sub)}</p><p class="mt-2 mono">${e(p.role)}</p>${dl(p.facts)}</div>${drip(B)}</header>
<div class="mx-auto max-w-[1200px] px-4 md:px-8 pt-drip pb-6">${p.metrics ? `<h2 class="ser text-3xl">Results</h2>${stats(p.metrics, 'stg stg3 mt-6')}<p class="mono mt-4 max-w-2xl">${e(p.metricNote)}</p>` : ''}
${p.table ? `<div class="tw mt-8"><table><caption class="sr-only">${e(p.title)} analytics</caption><thead><tr>${(p.tableHead || ['Metric', 'Reported', 'Context']).map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${p.table.map(m => `<tr><th scope="row">${m[0]}</th><td class="font-bold">${m[1]}</td><td>${m[2]}</td></tr>`).join('')}</tbody></table></div>` : ''}
${p.blocks.map(([h, ps]) => `<div class="grid md:grid-cols-[220px_1fr] gap-4 md:gap-12 py-10 border-t sepl"><h2 class="ser text-3xl">${h}</h2><div class="space-y-4 text-lg max-w-2xl">${ps.map(t => `<p>${e(t)}</p>`).join('')}</div></div>`).join('')}
${p.improve ? `<div class="py-10 border-t sepl"><h2 class="ser text-3xl">${p.improve.title}</h2><div class="tw mt-6"><table><thead><tr>${p.improve.head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${p.improve.rows.map(r => `<tr><th scope="row">${e(r[0])}</th><td>${e(r[1])}</td><td>${e(r[2])}</td></tr>`).join('')}</tbody></table></div><p class="mt-6 text-lg max-w-2xl">The next growth opportunity is conversion. Next priorities:</p><ol class="mt-3 list-decimal pl-6 space-y-1 max-w-2xl">${p.improve.next.map(n => `<li>${e(n)}</li>`).join('')}</ol></div>` : ''}
${p.pillars ? `<div class="py-10 border-t sepl"><h2 class="ser text-3xl">Content pillars</h2><p class="mt-3 max-w-2xl">Every post sits under one of eight pillars, so the feed stays varied but recognizable.</p><ul class="flex flex-wrap gap-2 mt-5">${PILLARS.map(t => `<li class="pill">${t}</li>`).join('')}</ul></div>` : ''}
${p.credit ? `<div class="py-10 border-t sepl"><h2 class="ser text-3xl">Credits</h2><p class="mt-3 max-w-2xl text-lg">${e(p.credit)}</p>${p.links ? `<p class="mt-4 text-sm">The initial designs: ${p.links.map((l, i) => `<a class="lnk2 mr-3" href="${l}" rel="noopener" target="_blank">post ${i + 1}</a>`).join('')}</p>` : ''}</div>` : ''}
<div class="py-10 border-t sepl"><h2 class="ser text-3xl">The work</h2>${p.feedNote ? `<p class="mt-3 max-w-2xl">${e(p.feedNote)}</p>` : '<p class="mt-3 max-w-2xl">Hover a graphic to fan out its carousel. Click to view in full resolution. Videos preview on hover and play with sound on click.</p>'}<div class="mt-8">${media}</div></div></div>
<div class="dk"><div class="mx-auto max-w-[1200px] px-4 md:px-8 py-14 flex flex-wrap items-center justify-between gap-6"><div><p class="mono">Next case study</p><a class="ser text-3xl lnk2" href="${U(purl(nx))}">${e(nx.title)}</a></div><div class="flex flex-wrap gap-3">${btn(U('/garage/'), 'Back to the garage', 'btn2')}${btn(U('/contact/'), 'Start a project')}</div></div></div></article>${mdScript()}`;
};
const exhBody = x => { const pg = x.slug === 'playground'; const oth = EXHIBITIONS.filter(y => y.slug !== x.slug); return `<article><header class="dk pgh"><div class="mx-auto max-w-[1200px] px-4 md:px-8 pt-28 pb-14"><nav aria-label="Breadcrumb" class="text-sm"><a class="lnk2" href="${U('/garage/')}">The Creative Vault</a> / <span>${pg ? 'Playground' : 'Exhibition'}</span></nav><p class="mono mt-6">${pg ? 'Personal and concept work' : 'Exhibition of selected works'}${x.role ? ' · ' + e(x.role) : ''}</p><h1 class="hh">${e(x.title)}</h1><p class="mt-3 text-xl max-w-2xl">${e(x.sub)}</p></div></header>
<div class="mx-auto max-w-[1200px] px-4 md:px-8 py-16"><p class="text-lg max-w-2xl">${e(x.blurb)}</p>${pg ? `<ul class="flex flex-wrap gap-2 mt-6">${x.lanes.map(l => `<li class="pill">${l}</li>`).join('')}</ul>` : ''}<div class="mt-10">${x.media.length ? mediaHTML(x.slug, x.media) : pend(pg ? 'Logofolio, posters, videos and photo edits are being hung here.' : 'Selected works are being hung on this wall.')}</div>
<p class="mt-12 text-sm">${pg ? '' : 'More on the wall: ' + oth.map(y => `<a class="lnk2 mr-3" href="${U(eurl(y))}">${e(y.title)}</a>`).join('') + `<a class="lnk2" href="${U('/playground/')}">The Design Playground</a>`}</p></div></article>${mdScript()}`; };

const mockPost = () => { const it = C.PENETRON_MEDIA[8], ok = has('assets/' + thumbF(it.f[0])); return `<div class="phone" id="mock"><div class="ptabs" role="tablist" aria-label="Preview platform"><button type="button" role="tab" aria-selected="true" data-pf="fb">Facebook</button><button type="button" role="tab" aria-selected="false" data-pf="ig">Instagram</button></div><div class="post fb" id="postm"><div class="ph"><i class="av"></i><div><b>Penetron Philippines</b><small>Scheduled · mock upload</small></div></div><div class="pimg">${ok ? `<img src="${A(thumbF(it.f[0]))}" alt="Mock post graphic" loading="lazy">` : art('Mock graphic', 1)}</div><p class="hk">${e(it.hook)}</p><p class="cp">${e(it.cap.split('. ').slice(0, 2).join('. '))}.</p><p class="cta">${e(it.cta)}</p><p class="tg">${e(it.tags)}</p><div class="acts"><span class="pill">Approve</span><span class="pill">Request changes</span></div></div></div>`; };
const about = () => `
<section class="dk pgh"><div class="mx-auto max-w-[1100px] px-4 md:px-8 pt-32 pb-14 grid md:grid-cols-[300px_1fr] gap-10 items-center"><div class="arch">${profileImg()}</div><div><p class="mono">Meet the Maker · ${LOCATION}</p><h1 class="hh">Behind every good idea is someone willing to build it.</h1><p class="mt-5 text-lg">${SUMMARY}</p><p class="mt-6 flex flex-wrap gap-3">${resumeBtn('Download my resume')}${btn(U('/contact/'), 'Get in touch', 'btn2')}</p></div></div>${drip(B)}</section>
${wrap(`<div class="max-w-2xl space-y-5 text-lg"><p>I believe good design goes beyond looking good. It should communicate, connect, and leave an impression. Whether I’m developing a visual identity, illustrating a story, building a digital campaign, or translating complex ideas into accessible content, my goal is to make every creative decision count.</p><p class="ser text-3xl">I don’t just make things look good. I make sure they make a point.</p></div>`, 'pt-drip')}
${wrap(`${h2('Experience')}<ol class="mt-8 tl">${JOBS.map(([r, o, d, bl]) => `<li><h3 class="font-bold text-lg">${e(r)}, ${e(o)}</h3><p class="mono">${e(d)}</p><ul class="mt-2 space-y-1 list-disc pl-5">${bl.map(b => `<li>${e(b)}</li>`).join('')}</ul></li>`).join('')}</ol>`, 'alt')}
${wrap(`<div class="grid md:grid-cols-[1fr_300px] gap-10 items-center"><div>${h2('Education')}<p class="mt-5 text-lg max-w-xl">${EDU}</p><p class="mt-4 max-w-xl">A degree in Literary and Cultural Studies is where my instinct for story, structure and audience comes from, and it shapes how I write hooks, plan campaigns and design for people.</p></div><div class="arch">${profileImg('grad')}</div></div>`)}
${wrap(`${h2('Skills and tools')}<div class="grid md:grid-cols-2 gap-10 mt-8"><div class="space-y-5">${SKILLS.map(([a, b]) => `<div><h3 class="font-bold">${a}</h3><p class="text-sm mt-1">${e(b)}</p></div>`).join('')}</div><div><h3 class="font-bold">Tools on the bench</h3><p class="mt-3 flex flex-wrap gap-2">${TOOLS.map(t => `<span class="pill">${t}</span>`).join('')}</p></div></div>`, 'alt')}
<section class="orng">${wrap(`<div class="grid md:grid-cols-[1fr_340px] gap-10 items-center"><div><p class="mono">Fun fact</p>${h2('I use AI to streamline my work, and I’m building something for approvals.', 'mt-2')}<p class="mt-5 text-lg max-w-xl">I’m developing a website system for managing content calendars and cutting the friction out of client approvals. Approvers see exactly how each post will look on their chosen platform, with the mock upload, graphic, caption, CTA and hashtags already visible and easy to reach. Try the preview.</p></div>${mockPost()}</div>`)}${drip(O)}</section>
${wrap(`${h2('Creative principles')}${prCards()}`, 'pt-drip')}`;

const services = () => `
<section class="dk pgh"><div class="mx-auto max-w-[1200px] px-4 md:px-8 pt-32 pb-14"><p class="mono">What We Work On · Services</p><h1 class="hh">A little bit of strategy. A lot of creative thinking.</h1><p class="mt-4 max-w-2xl text-lg">Five connected capability groups, each with the projects that show them in practice.</p></div></section>
${wrap(`<ul class="space-y-5">${SERVICES.map(s => `<li class="sv"><h2 class="ser text-3xl">${e(s.n)}</h2><ul class="flex flex-wrap gap-2 mt-4">${s.d.map(d => `<li class="pill">${e(d)}</li>`).join('')}</ul><p class="mt-5 text-sm"><span class="font-bold">See it in practice:</span> ${s.p.map(k => `<a class="lnk2 mr-3" href="${U(purl(P(k)))}">${e(P(k).title)}</a>`).join('')}</p></li>`).join('')}</ul>`)}
${wrap(`${h2('How a project moves.')}<ol class="grid md:grid-cols-5 gap-4 mt-10">${FLOW.map(([a, b], i) => `<li class="fl"><span class="mono">Step ${i + 1}</span><h3 class="ser text-2xl mt-1">${a}</h3><p class="text-sm mt-2">${b}</p></li>`).join('')}</ol><p class="mt-10">${btn(U('/contact/'), 'Start a project')}</p>`, 'alt')}`;

const contact = () => `
<section class="dk pgh" style="min-height:100svh"><div class="mx-auto max-w-[900px] px-4 md:px-8 pt-32 pb-14 relative"><p class="mono">Pull Into the Garage · Contact</p><h1 class="hh">Got an idea? Let’s get it out of the parking lot.</h1><p class="mt-4 text-lg">For creative collaborations, professional opportunities, and projects worth building. Based in ${LOCATION}.</p><p class="mt-5 flex flex-wrap items-center gap-4"><a class="lnk2 text-xl" href="mailto:${EMAIL}">${EMAIL}</a>${resumeBtn('Resume (PDF)', 'btn2')}</p>
<form id="form" class="mt-10 grid md:grid-cols-2 gap-4" novalidate data-endpoint="${FORM_ENDPOINT}" data-mail="${EMAIL}">
<label>Name<input name="name" required autocomplete="name"></label><label>Email<input name="email" type="email" required autocomplete="email"></label>
<label>Organization (optional)<input name="org" autocomplete="organization"></label>
<label>Project type<select name="type" required><option value="">Choose one</option><option>Brand design</option><option>Social media and content strategy</option><option>Graphic design and illustration</option><option>Video and multimedia</option><option>Something else</option></select></label>
<label>Desired timeline<input name="timeline"></label><label>Budget range (optional)<input name="budget"></label>
<label class="md:col-span-2">Project summary<textarea name="summary" rows="5" required></textarea></label>
<input class="hp" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="md:col-span-2 chk"><input type="checkbox" name="consent" required> I agree that my details are used only to reply to this inquiry.</label>
<div class="md:col-span-2 flex flex-wrap items-center gap-4"><button class="btn" type="submit">Send to the garage</button><span id="fm" role="status"></span></div>
<p class="md:col-span-2 text-sm opacity-80">Privacy: I collect only what I need to respond and never share it.</p></form></div></section>`;
const nf = () => wrap(`<h1 class="hh">This parking spot is empty.</h1><p class="mt-4 text-lg">The page you wanted isn’t here.</p><p class="mt-6">${btn(U('/'), 'Back to the garage')}</p>`, 'pt-40');

const PAGES = [
 { path: '/', slug: 'home', title: 'Punto Garaje | Creative Marketing, Brand Design & Social Media', desc: 'Punto Garaje is the creative portfolio of Dorothy Mae D. Geraga: social media strategy, brand and graphic design, illustration and content production.', body: home },
 { path: '/garage/', slug: 'garage', title: 'The Garage: Creative Vault | Punto Garaje', desc: 'Walk through an interactive first-person garage and open toolboxes of case studies and exhibitions.', body: garage },
 { path: '/work/', slug: 'work', title: 'Creative Portfolio | Punto Garaje', desc: 'Case studies in order: Blacc Studio (Penetron PH, Acuatec, BioQuick, Markets’ Choice), PUP Campus Journalists and Lynxir.', body: work },
 { path: '/services/', slug: 'services', title: 'Services | Punto Garaje', desc: 'Brand identity, social media and content strategy, graphic design, video and workflow quality assurance.', body: services },
 { path: '/about/', slug: 'about', title: 'About Dorothy Mae Geraga | Punto Garaje', desc: 'Creative marketing and social media professional with a Literary and Cultural Studies background. Resume, experience and tools.', body: about },
 { path: '/contact/', slug: 'contact', title: 'Contact | Punto Garaje', desc: 'Pull into the garage: start a project or get in touch.', body: contact },
 ...PROJECTS.map(p => ({ path: purl(p), slug: p.slug, title: p.title + ' Case Study | Punto Garaje', desc: p.card, body: () => projBody(p) })),
 ...[...EXHIBITIONS, PLAYGROUND].map(x => ({ path: eurl(x), slug: x.slug, title: x.title + (x.slug === 'playground' ? '' : ' Exhibition') + ' | Punto Garaje', desc: x.blurb.slice(0, 150), body: () => exhBody(x) }))];

const favicon = () => BR('favicon.svg') ? A('brand/favicon.svg') : A('img/favicon.svg');
const head = p => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>${e(p.title)}</title><meta name="description" content="${e(p.desc)}"><link rel="canonical" href="${SITE}${p.path}"><meta name="theme-color" content="${B}"><meta property="og:type" content="website"><meta property="og:site_name" content="Punto Garaje"><meta property="og:title" content="${e(p.title)}"><meta property="og:description" content="${e(p.desc)}"><meta property="og:url" content="${SITE}${p.path}"><meta property="og:image" content="${SITE}/assets/img/og.jpg"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${favicon()}" type="image/svg+xml"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,600;1,800&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="${A('css/site.css')}"><script>try{var d=document.documentElement;if(sessionStorage.sh)d.classList.add('shin');if(localStorage.spooky==='off')d.dataset.spooky='off'}catch(e){}</script>${p.path === '/' ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [{ '@type': 'Person', name: OWNER, jobTitle: 'Creative Marketing & Social Media', email: EMAIL, url: SITE + '/', address: { '@type': 'PostalAddress', addressLocality: 'Mandaluyong City', addressCountry: 'PH' } }, { '@type': 'WebSite', name: 'Punto Garaje', url: SITE + '/' }] })}</script>` : ''}</head>`;
const shell = (p, inner) => `${head(p)}<body data-root="${root}"${BR('drip-effect.svg') && BR('horizontal-orange.svg') ? ' data-brand' : ''}>${BATSYM}<div id="sh" aria-hidden="true"></div><a class="skip" href="#main">Skip to content</a>${header(p.path)}<main id="main" tabindex="-1">${inner}</main>${footer()}${lbDialog}<script src="${A('js/main.js')}" defer></script></body></html>`;
const write = (rel, txt) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };

if (!PREVIEW) {
  for (const p of PAGES) { root = '../'.repeat(p.path.split('/').filter(Boolean).length); write(p.path.slice(1) + 'index.html', shell(p, p.body())); }
  root = ''; const nfp = { path: '/404.html', title: 'Page not found | Punto Garaje', desc: 'Page not found.' };
  write('404.html', shell(nfp, nf()).replace(/(href|src)="(\.\/|\.\.\/)*assets/g, '$1="/assets'));
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${PAGES.map(p => `<url><loc>${SITE}${p.path}</loc></url>`).join('')}</urlset>`);
  write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
  write('.nojekyll', '');
  console.log('Built', PAGES.length, 'pages');
} else {
  root = '';
  const routes = PAGES.map(p => `<div class="route" data-route="${p.slug === 'home' ? '' : p.slug}" data-title="${e(p.title)}" hidden>${p.body()}</div>`).join('');
  let html = head(PAGES[0]) + `<body data-preview data-root="">${BATSYM}<div id="sh" aria-hidden="true"></div><a class="skip" href="#main">Skip to content</a>${header('')}<main id="main" tabindex="-1">${routes}</main>${footer()}${lbDialog}<script>${fs.readFileSync('assets/js/main.js', 'utf8')}</script></body></html>`;
  html = html.replace(/<link rel="stylesheet" href="assets\/css\/site.css">/, `<style>${fs.readFileSync('assets/css/site.css', 'utf8')}</style>`);
  // preview only: embed small thumbnails (the real build links the full files)
  const { default: sharp } = await import('sharp');
  const names = [...new Set([...html.matchAll(/assets\/img\/(?:full\/)?([\w.-]+\.(?:webp|jpg))/g)].map(m => m[1]))];
  const uri = {};
  for (const n of names) { const f = 'assets/img/' + n; if (!has(f)) continue; const w = /^(profile|grad)\./.test(n) ? 700 : 420; uri[n] = 'data:image/webp;base64,' + (await sharp(f).resize({ width: w, withoutEnlargement: true }).webp({ quality: 62 }).toBuffer()).toString('base64'); }
  html = html.replace(/assets\/img\/(?:full\/)?([\w.-]+\.(?:webp|jpg))/g, (m, n) => uri[n] || m);
  html = html.replace(/(?:assets\/brand|\.\.\/brand)\/([\w.-]+\.svg)/g, (m, n) => has('assets/brand/' + n) ? 'data:image/svg+xml;base64,' + fs.readFileSync('assets/brand/' + n).toString('base64') : m);
  write('index.html', html); console.log('Preview built', Math.round(html.length / 1024), 'KB');
}
