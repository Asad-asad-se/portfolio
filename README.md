# Portfolio: how to edit

This is a plain static site. There is no build step. Open `index.html` in a browser, or push the folder to GitHub and let Netlify serve it.

## Where things live

| What | File |
| --- | --- |
| Projects, websites, quotes, skills, contact logos | `js/data.js` |
| Headline, DentaDesk section, About text | `index.html` |
| Colours, fonts, spacing | `css/style.css` (colours are the variables at the top) |
| Code that builds the lists from `data.js` | `js/main.js` (you should not need to touch it) |
| Logos used for the contact buttons | `js/icons.js` |

## Add a project (for example 2nd Year Streak or ApniBike)

1. Save a screenshot in `images/projects/`, for example `apnibike.jpg`. About 1600 pixels wide is plenty. The top of the image is what shows, so crop it to the home page.
2. Open `js/data.js`. Find the `projects` list. A ready-made example is sitting there inside a comment. Remove the `/*` and `*/` marks around one entry, or copy this and paste it above the closing `]`:

```js
{
  type: "project",
  title: "ApniBike",
  summary: "One or two plain sentences about what it does.",
  stack: ["JavaScript", "Firebase"],
  media: { image: "images/projects/apnibike.jpg", alt: "What the screenshot shows" },
  links: { live: "https://...", github: "https://github.com/Asad-asad-se/..." }
},
```

3. Save and refresh the page.

Notes:
- `type: "project"` shows it under Projects. `type: "website"` shows it under Websites.
- A project with `media` gets a large row. A project without `media` goes into the compact list.
- `links` can have `live`, `github`, `linkedin` and `video`. If a link is empty or missing, its button simply does not appear.
- For a video demo use `media: { video: "videos/x.mp4", poster: "images/projects/x.png" }`. Add `portrait: true` for a phone-shaped video.
- Entries show in the same order as in the file.

## Add the GitHub links you already have

In `js/data.js`, find the project and put the repository address in `links: { github: "" }`. The "Code on GitHub" button appears by itself.

## Other lists

- Quotes: add an entry to `testimonials`.
- Skills: add a line to `skills`.
- Contact logos: add an entry to `contacts`. The `id` must be one of `whatsapp`, `email`, `linkedin`, `github`. To add another logo, add its SVG to `js/icons.js` under a new name.

## Changing the colours

Open `css/style.css` and edit the variables at the top (`--black`, `--yellow`, `--cream`). Everything else follows.

## Folders

```
index.html
css/style.css
js/data.js   js/main.js   js/icons.js
fonts/       the Bricolage Grotesque font file, loaded from this folder
images/      hero.jpg, og-image.jpg
images/projects/   screenshots and video posters
videos/      demo videos
```
