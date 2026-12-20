# Punto Garaje

Portfolio of Dorothy Mae D. Geraga: *Don't just park that thought. Build something with it.*

A fast static site: real multi-page HTML (clean URLs, per-page SEO), Tailwind compiled to one CSS file, one small JavaScript file, no framework. Colors: `#ff9000`, `#342d1f`, `#ffefdd`.

## Pages
| URL | What it is |
|---|---|
| `/` | Entrance: park the car, the garage door opens, then proof, principles and about preview |
| `/garage/` | **First-person 3D garage.** Toolboxes are the case studies; framed boards on the left wall are the exhibitions; a door leads to About; the front desk leads to Contact |
| `/work/` | Flat, accessible list of the same work |
| `/work/penetron-ph/`, `/acuatec/`, `/bioquick/`, `/markets-choice/`, `/pup-campus-journalists/`, `/lynxir/` | Case studies, in order (Blacc Studio first) |
| `/exhibitions/oneiric-chronicles/`, `/soar-up/`, `/switch-asia/` | Exhibitions of selected works (not case studies) |
| `/playground/` | Logofolio, posters, videos, photo manipulation |
| `/services/`, `/about/`, `/contact/` | Services, resume-based About (with the AI and approval-system fun fact), inquiry form |

## Your assets are already imported
This zip already contains the images (web size and full resolution), videos, logos, Drip Effect, favicon, profile and graduation photos and resume from your Drive folder, and the pages are built. You can deploy it as is.

To add or change files later, pick one:
- **No terminal:** copy new files into `assets/media/`, keeping the same folder names as in Drive. The site picks them up by name (original size).
- **With Node.js:** `npm install`, then `npm run assets -- "/path/to/Punto Garaje Assets"` and `npm run build`. The importer makes web-sized and full-resolution versions, and lists anything it could not find. (`npm: command not found` means Node.js is not installed; get the LTS version from nodejs.org and reopen the terminal.)
- **Ask Claude** to import a new zip and rebuild.

Media lists live in `content.mjs`; add a file path there to show a new image or video.

## Controls and interactions
- **Garage:** every toolbox is already in front of you, no controls needed. Hover (or focus with the keyboard) to lift a lid, click or tap to step up and open its page. Moving the mouse or dragging gently shifts your view, and the view resets to the entrance every time you come back into the garage. Reduced-motion users jump straight to the page.
- **Graphics:** hovering a graphic that is part of a carousel fans out the next slides; clicking opens the whole carousel in full resolution (arrows, thumbnails, keyboard).
- **Videos:** a poster frame shows until you hover; hovering previews (muted), clicking plays with sound and controls. Videos only load when needed.
- **Penetron mock feed:** the first slide of each post; click to open the carousel with its hook, caption, CTA and hashtags.
- **Spooky touches** (bats, cobweb, spiders, jack-o-lantern) can be turned off in the footer.

## Edit content
Everything is in `content.mjs` (copy, metrics, media lists with Drive file paths). Layout is in `build.mjs`, styling in `src/input.css`. Run `npm run build` after changes. `npm run preview` builds a single-file preview in `dist-preview/`. View locally with `npx serve .`.

## Deploy
- **Netlify** (your resume lists puntogaraje.netlify.app): connect the repo; `netlify.toml` already sets `npm run build`.
- **GitHub Pages:** Settings > Pages > deploy from `main` / root, or use `.github/workflows/pages.yml`.
- Set `SITE` in `content.mjs` (default `https://puntogaraje.netlify.app`) so canonical links and the sitemap are right.
- Contact form: paste a Formspree or Netlify Forms URL into `FORM_ENDPOINT`; otherwise it opens the visitor's email app.

## Still to add or confirm
- [ ] Assets for PUP Campus Journalists, Lynxir, Oneiric Chronicles, Soar UP, Switch Asia and the Playground (those pages show "Still parked" until media is listed in `content.mjs`).
- [ ] Captions for the Leak Repair carousel (Sept 22), the Sept 25 back-up static and the Nov 28 reel; the finalized captions are on the Penetron Facebook page.
- [ ] Penetron case study: confirm the teammate credit wording (Samantha Lazaro). The hospital spotlight uses the caption that is already public on the page.
- [ ] Client permission for all client work and analytics; Penetron phone and email were deliberately left out of captions.
- [ ] Your phone number is in the resume PDF but not printed on the site; add LinkedIn if you want it.
- [ ] Videos over 100 MB cannot be committed to GitHub (the largest here is under that).
