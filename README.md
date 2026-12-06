# Game Developer Portfolio

Live site: **https://thinhqtran123.github.io/**
Vietnamese version: https://thinhqtran123.github.io/?lang=vi

Static site (HTML + CSS + JS, no build step), hosted on GitHub Pages.
Responsive for desktop and mobile, bilingual EN / VI.

## Edit content

All content lives in [`assets/js/data.js`](assets/js/data.js):

| Section     | Key in `data.js`        |
|-------------|-------------------------|
| Name, title, links, email, CV | `profile` |
| Numbers under hero | `stats` |
| About       | `about`                 |
| Skills      | `skills`                |
| Projects    | `projects`              |
| Experience / Education | `experience` |
| Button and menu text | `ui`           |

- Bilingual text: `{ en: "...", vi: "..." }`.
- Empty link `""` hides its button.
- Project video: YouTube video ID only (e.g. `dQw4w9WgXcQ`).

## Images and CV

- Avatar: replace `assets/img/avatar.svg` or point `profile.avatar` to a new file (square, ~600×600).
- Project thumbnails: `assets/img/`, 16:9 (e.g. 1280×720). PNG, JPG, WebP or GIF.
- CV PDF: put in `assets/cv/` and set `profile.cv`.

## Run locally

```powershell
python -m http.server 8000
```

Open http://localhost:8000

## Deploy

Settings → Pages → Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
Every push to `main` updates the live site in about 1 minute.
