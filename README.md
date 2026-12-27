# Muhammad Asad Ullah — portfolio

Editorial redesign of the personal portfolio, with project case studies, services, about and contact pages. The site is static HTML, CSS and small progressive-enhancement JavaScript. No build step, dependencies or trackers.

## Preview

Open `index.html` directly, or serve from the root:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Maintenance

- `index.html`: homepage, service estimates and featured projects.
- `work.html`: complete project collection; case studies are semantic HTML and accessible without JS.
- `about.html`, `contact.html`, `privacy.html`, `404.html`: secondary pages.
- `css/style.css`: fonts, visual system, layout and responsive styles.
- `js/site.js`: optional project filters, pricing currency switch.
- `images/`, `fonts/`, `videos/`: existing authentic assets.
- Keep Markdown mirrors and `llms.txt` current when changing public content. The Netlify edge function negotiates Markdown on supported page routes.
- Keep the canonical URLs and sitemap current. Existing anchor URLs are preserved.

## Validation

Run the dependency-free smoke checks before committing changes:

```bash
python3 tests/check_site.py
```

The checks cover local assets, anchors, page landmarks, image accessibility basics and sitemap syntax. Review layouts and behavior in the browser as well.

## Release

Main is the existing Netlify production branch. Preview and validate changes in a separate branch before merging them. Netlify automatically publishes the production branch.
