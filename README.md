# Komal Bhalshankar — Single Page Portfolio (Tailwind + Vanilla JS)

## Files
- `index.html` — single-page HTML
- `css/styles.css` — small custom CSS (Tailwind loaded via CDN)
- `js/main.js` — all interactivity (scrollspy, theme, code demos, terminal, contact)
- `assets/` — images and `resume.pdf`

## How to run locally
1. Open the project folder in IntelliJ (File → Open).
2. Ensure files are present and `assets/resume.pdf` exists (replace placeholder with your actual PDF).
3. Right-click `index.html` → `Open in Browser` or simply double-click `index.html` to open in your default browser.
    - No build tools required — Tailwind is loaded via CDN.

## Where to replace content
- `assets/resume.pdf` — replace with your real resume PDF.
- `assets/avatar.svg` — replace with your avatar.
- `assets/img-hero.jpg`, `assets/img-project-1.jpg` — replace with optimized images.
- In `index.html`:
    - Update any text placeholders (About, Projects) with real content.
    - Update the `mailto:` address in `js/main.js` (contact form).
- In `js/main.js`:
    - Replace `snippets` array with real code samples you want to show.
    - Tweak UI strings as needed.

## Notes on features & deployment
- **Theme toggle** persists to `localStorage`.
- **Scrollspy** uses `IntersectionObserver` — highlights the active nav item.
- **Contact form** uses `mailto:` fallback. For true form submissions replace with:
    - Netlify Forms (add `netlify` attributes) or
    - A serverless function (AWS Lambda, Netlify Functions) or
    - A small Node/PHP endpoint to handle POST requests.
- **Syntax highlighting**: Small client-side regex-based highlighter included (no external libraries). Replace with a full highlighter (Prism.js) if you want more languages.

## Deploy to GitHub Pages (quick)
1. Commit the folder to a Git repository.
2. Push to GitHub (e.g., repo `komal-portfolio`).
3. On GitHub, go to **Settings → Pages**.
4. Under *Source*, choose `main` branch and `/ (root)` folder, Save.
5. After a few minutes, your site will be live at `https://<username>.github.io/<repo>/`.
    - If you want it on `https://<username>.github.io/` use the repo named `<username>.github.io`.
6. For images/resume to download properly, ensure `assets/resume.pdf` is committed.

## Deploy to Netlify (quick)
1. Create a Netlify account.
2. Click *New site from Git* → connect GitHub → pick the repo.
3. Build command: **none**. Publish directory: `/`.
4. Deploy site.

## IntelliJ notes
- Simply open the folder as a project.
- No build tools required.
- If you want to run a simple static server from IntelliJ Terminal:
    - Python (if installed): `python -m http.server 5500` then open `http://localhost:5500`.
    - Node (if installed): `npx http-server -p 5500`

## Accessibility & performance tips
- Replace hero/project images with optimized images and add `srcset`.
- Provide longdesc or captions if images require context.
- Ensure color contrast in dark/light modes meets WCAG where possible.

