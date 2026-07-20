# The Momentum Project Website

A zero-dependency static website designed for Cloudflare Pages, Netlify, GitHub Pages, or any basic web host.

## Edit before deployment

Open `config.js` and update:

- `appStoreUrl` after the public App Store URL exists
- `supportEmail`
- `websiteUrl`

Replace the temporary content inside `privacy.html` with the finalized TermsFeed privacy-policy HTML before public launch. Confirm that the website privacy policy and the answers in App Store Connect match.

Review `terms.html` before launch.

## Preview locally

Double-click `index.html`, or run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to Cloudflare Pages

1. Create a GitHub repository.
2. Upload all files from this folder to the repository root.
3. In Cloudflare Pages, connect the repository.
4. Framework preset: None
5. Build command: leave blank
6. Build output directory: `/`
7. Add your custom domain.

No Node.js, build process, database, or paid hosting is required.