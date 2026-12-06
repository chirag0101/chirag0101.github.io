# Chirag Suryawanshi: portfolio

Static site: plain HTML, CSS and JS. No build step, no dependencies, no network requests besides your own files.

## Design: "Terminal"
- **Palette:** midnight navy `#090D14` with a mint accent `#2EE6A6` in dark mode; slate `#F4F7FA` with a green accent `#007A55` in light mode. One accent colour, WCAG AA text contrast in both.
- **Signature piece:** the hero is a mini code editor showing you as a Java class (`public class Chirag implements Engineer`) with syntax highlighting, line numbers, a blinking caret and a status bar. It is generated from `hero.code` in `content.js`, and stays dark in light mode like a real IDE.
- **Command palette:** press **Ctrl/Cmd + K** (or `/`) to jump to any section, download the resume, email, open GitHub/LinkedIn or toggle the theme.
- **Details:** dot-grid backdrop, `01 //` section numbers, terminal-style footer status bar. All motion is subtle and switches off with `prefers-reduced-motion`.
- **Type:** system fonts only (no web-font requests).

## Files
| File | Purpose |
|---|---|
| `content.js` | **All your text**, including the code-editor panel. Edit this only. |
| `index.html` | Head/SEO, JSON-LD, page shell |
| `app.js` | Renders content, theme toggle, nav highlight |
| `styles.css` | Theme variables + layout |
| `assets/` | favicon, social preview (`og.png`), resume PDF |
| `robots.txt`, `sitemap.xml` | SEO |

## Run locally
Open `index.html` in a browser, or serve it:
```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Edit
1. Open `content.js`. Any leftover `[TODO ...]` text shows highlighted yellow on the page so it cannot ship by accident (there are none right now). Optional additions are in `TODO.md`.
2. Replace `assets/Chirag_Suryawanshi_Resume.pdf` when your resume changes.
3. If your URL changes, update it in `index.html` (canonical, og:url, og:image, twitter:image, JSON-LD), `robots.txt`, `sitemap.xml` and `content.js`.

## Deploy to Vercel
1. Push the `portfolio` folder contents to a GitHub repo (the repo root should contain `index.html`).
2. On vercel.com choose **Add New → Project**, import the repo.
3. Framework preset: **Other**. Build command: none. Output directory: leave empty (root).
4. Deploy. Later pushes redeploy automatically.

GitHub Pages also works: Settings → Pages → deploy from `main`, root folder.

## Why plain HTML/JS instead of Tailwind + Alpine
No CDN or build means a faster page and fewer things to break. The one trade-off is that the content is rendered by JavaScript. Google handles this, but some simple recruiter-tool crawlers do not. The `<title>`, meta description, Open Graph tags and JSON-LD are all static HTML, so link previews and search snippets are unaffected. If you want fully static body text later, a 20-line Node script can pre-render `content.js` into `index.html`.

## Lighthouse
I could not run Lighthouse here (no network for installs). Run it yourself in Chrome DevTools after deploying. The page makes no third-party requests, uses no web fonts, and has no images except the favicon, so 95+ should be realistic. Check the accessibility score especially after you replace the TODOs.
