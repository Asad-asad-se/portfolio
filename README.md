# Muhammad Asad Ullah — Portfolio

I build websites and online stores for businesses.

**Live site:** https://muhammad-asad-ullah.netlify.app
**WhatsApp:** [0304 2409964](https://wa.me/923042409964)

---

## About the site

A fast, plain static site. No framework and no build step.
It works well on phones.

**What's on the page**

1. Hero with photo and a WhatsApp button
2. Services with prices and delivery time
3. Four recent projects
4. How it works, in three steps
5. About and a client quote
6. Contact

**Built with:** HTML, CSS and plain JavaScript. Hosted on Netlify.

---

## Run it locally

Open `index.html` in a browser. That's it.

Or, to test it like a real server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

---

## Deploy

Push to `main`. Netlify publishes it in a minute or two.

---

## How to edit

### Where things live

| What | File |
| --- | --- |
| Headline, prices, How it works, About text | `index.html` |
| Recent work, client quotes, contact logos | `js/data.js` |
| Colours, fonts, spacing | `css/style.css` |
| PKR / USD price switch | `js/pricing.js` |
| Code that builds the lists | `js/main.js` (no need to touch it) |

### Change a project in Recent work

Keep it to your 4 best pieces. Coursework stays on GitHub.

1. Save a screenshot in `images/projects/`, about 1600 px wide. The top left shows.
2. Open `js/data.js`, find the `work` list and edit an entry:

```js
{
  kind: "Online store",
  title: "Name",
  summary: "One short sentence.",
  image: "images/projects/name.jpg",
  alt: "What the screenshot shows",
  links: { live: "https://...", video: "" }
},
```

3. Save and refresh. An empty link shows no button.

### Change prices or delivery days

Both are in `index.html`, in the "What I build" section.
Each price has a PKR version (`data-pk`) and a USD version (`data-intl`). Change both.

### Add a client quote

Add an entry to `testimonials` in `js/data.js`.
Only real clients, with their permission.

### Change colours

Edit the variables at the top of `css/style.css`:
`--black`, `--yellow`, `--cream`. Everything else follows.

### After any homepage change

Update `index.md` with the same text.
Search engines and AI tools read that file instead of the page.

---

## Folders

```
index.html            the homepage
about.html  contact.html  privacy.html  404.html
*.md                  plain-text copies of each page
css/style.css
js/data.js  main.js  pricing.js  icons.js
images/               photo and social preview
images/projects/      project screenshots
videos/               demo videos
fonts/                font files, served from here
netlify/              serves the .md copies when asked
```

---

© Muhammad Asad Ullah, Islamabad, Pakistan
