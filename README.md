# Ubaldo Rodriguez — GIS Portfolio

A single-page portfolio site built with plain HTML/CSS/JS (no build step, no dependencies to install). Formal, report-style layout with real ArcGIS Pro map exports, an interactive Leaflet locator map, and an embedded ArcGIS StoryMap.

## File structure

Everything sits flat in the repo root — no subfolders, so there's nothing that can go wrong with drag-and-drop uploads:

```
index.html
style.css
script.js
crime-points.jpg
crime-density.jpg
graffiti-bivariate.jpg
graffiti-density.jpg
transit-poster-full.jpg
transit-poster.pdf
```

## Updating on GitHub (no terminal needed)

1. Go to your repo on github.com.
2. Click into the file you want to change (e.g. `index.html`).
3. Click the pencil icon (top right) to edit.
4. Make your change, scroll down, click **Commit changes** directly to `main`.
5. Wait about a minute, then hard-refresh your live site (Cmd+Shift+R / Ctrl+Shift+R) to bypass browser cache.

To add a new image: on the repo's main page, click **Add file > Upload files**, drag the image file straight into the drop zone (no folder needed), and commit.

## Editing content

- **Case studies**: each is an `<article class="project">` block in `index.html`. Text, bullet points, and tags all live directly in the markup.
- **Map images**: swap the `src` on any `<img>` tag inside a `.project-figure` div for a different filename.
- **Map markers / locator map**: `script.js`, the `sites` array — update `lat`/`lng` if a project location changes.
- **StoryMap embed**: swap the `src` on the `<iframe>` in the `#storymap` section for a different StoryMap or web map URL.
- **Colors/fonts**: defined as CSS variables at the top of `style.css` — change once, applies everywhere.

## Adding more projects

Copy an existing `<article class="project">` block, update its content and image filenames, and add a matching entry to the `sites` array in `script.js` if you want it pinned on the locator map.
