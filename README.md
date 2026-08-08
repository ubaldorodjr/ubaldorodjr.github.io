# Ubaldo Rodriguez — GIS Portfolio

A single-page portfolio site built with plain HTML/CSS/JS (no build step, no dependencies to install). Features an interactive Leaflet map of project locations and an embedded ArcGIS StoryMap.

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `portfolio` or `yourname.github.io` — the latter gives you a URL like `yourname.github.io` with no extra path).
2. Push these files to the repository root:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. On GitHub: go to the repo's **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`. Save.
5. GitHub will give you a live URL within a minute or two, typically:
   - `https://YOUR_USERNAME.github.io/YOUR_REPO/` (normal repo name), or
   - `https://YOUR_USERNAME.github.io/` (if the repo is named exactly `YOUR_USERNAME.github.io`)

## Using a custom domain (optional)

If you buy a domain (e.g. from Namecheap, Google Domains, Cloudflare):
1. Add a `CNAME` file to the repo root containing just your domain, e.g. `ubaldorodriguez.com`.
2. In your domain registrar's DNS settings, add either:
   - An `A` record pointing to GitHub's IPs (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153), or
   - A `CNAME` record pointing to `YOUR_USERNAME.github.io`
3. Back in repo Settings > Pages, enter your custom domain and enable "Enforce HTTPS" once it's verified.

## Editing content

- **Projects**: edit the `<article class="project">` blocks in `index.html`. Each has `data-lat`/`data-lng` used implicitly for reference — the actual map coordinates live in `js/script.js` in the `sites` array, so update both if a project's location changes.
- **Map markers**: `js/script.js`, the `sites` array near the bottom.
- **StoryMap embed**: swap the `src` on the `<iframe>` in the `#storymap` section for any other ArcGIS StoryMap or web map URL.
- **Colors/fonts**: all defined as CSS variables at the top of `css/style.css` — change once, applies everywhere.

## Adding real screenshots

Right now the project cards are text-only. To add screenshots of your ArcGIS Pro maps:
1. Drop image files into a new `images/` folder.
2. Inside each `.project-body` div in `index.html`, add `<img src="images/yourfile.jpg" alt="Description of the map" style="width:100%; border-radius:6px; margin-bottom:16px;">` before the `<ul>`.
