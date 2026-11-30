# Adam Danieal — Portfolio Website

A five-page professional portfolio built with plain HTML, CSS and JavaScript. No build step, no
dependencies — open it, edit it, and host it anywhere.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, highlights, focus areas, featured experience and projects |
| `about.html` | Bio, quick facts, skills, education and certifications |
| `experience.html` | Full professional timeline, dissertation and training |
| `projects.html` | Four detailed project case studies |
| `contact.html` | Contact details, recommendation form, availability and references |
| `404.html` | Friendly not-found page |

## Preview locally

**Option A — double-click `index.html`.** Everything works from the file system.

**Option B — run a local server** (recommended, so links and downloads behave exactly like
production):

```powershell
# from this folder
python -m http.server 8000
# then open http://localhost:8000
```

If you do not have Python, install the "Live Server" extension in VS Code and click **Go Live**.

## What to replace

1. **Profile photo** — save a portrait image as `assets/img/profile.jpg` (roughly 4:5, e.g.
   800 × 1000 px). The empty photo slot on the home page will pick it up automatically. Until then
   the slot is clearly labelled.
2. **CV download** — `assets/cv.pdf` is currently a placeholder PDF. Replace it with your real
   resume, keeping the same filename, so every "Download CV" button works.
3. **Content** — edit the text directly in the HTML files. Each page is self-contained, so the
   header and footer appear in every file; if you change a nav link, update it in all pages.
4. **Accent colour** — in `assets/css/style.css`, change `--accent` and `--accent-dark` under
   `:root`. The navy palette is defined just above them.
5. **References** — listed on `contact.html`. Remove the section if you prefer to keep referee
   details private.
6. **Recommendations** — visitors submit the form on `contact.html#recommendations`; their email
   app opens with the message addressed to you. Approved recommendations can then be added to the
   page manually.

## Deploy

### GitHub Pages (free)

1. Create a repository on GitHub, e.g. `portfolio`.
2. Upload all files (keep the `assets` folder structure).
3. Go to **Settings → Pages**, set **Source** to `Deploy from a branch`, branch `main`, folder
   `/ (root)`, and save.
4. Your site appears at `https://<username>.github.io/portfolio/`.

### Netlify (free, drag and drop)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag this whole folder onto the page.
3. Netlify gives you a live URL instantly; you can rename it or add a custom domain.

> The contact page uses direct links (email, phone, LinkedIn) and a recommendation form that opens
> the visitor's email app, so there is no backend to configure. To collect submissions
> server-side instead, point the form at Formspree or enable Netlify Forms.

## Structure

```
Default Project/
├── index.html
├── about.html
├── experience.html
├── projects.html
├── contact.html
├── 404.html
├── robots.txt
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    ├── img/
    │   ├── favicon.svg
    │   └── profile.jpg   ← add your photo
    └── cv.pdf            ← replace placeholder
```

## Notes

- Responsive down to small phones, with a collapsible mobile menu.
- Semantic landmarks, skip link, visible focus states, alt text and reduced-motion support.
- Subtle hover transitions, a sticky header and a copy-email button on the contact page.
- No external fonts, libraries or trackers — the site loads entirely from local files.
