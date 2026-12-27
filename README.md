# Manish Katel · Portfolio

Personal portfolio website: https://www.manishkatel.com.np/

A single-page site with a sticky sidebar (animated avatar, skills and links) and three tabs:

- **Home**: a short video introduction with English captions, and an About section
- **Experience**: research assistant work at Southern Miss
- **Projects**: Data Analyzer, GoldenHub and others

Plain HTML, CSS and JavaScript. No build step and no libraries.

## Folder layout

```
index.html              page markup, SEO tags and structured data
css/style.css           all styles
js/main.js              tabs, layout fitting and the avatar animation
assets/
  img/                  avatar still, video poster, social share image
  video/                avatar idle / wave / wink clips and the intro video
  captions/             intro.en.vtt (captions for the intro video)
  icons/                favicon and app icons
favicon.ico
site.webmanifest
robots.txt
sitemap.xml
```

## Run locally

```
python -m http.server 8000
```

Then open http://localhost:8000.
