# Special 1 — English Academy

A premium demo platform for **Mr. Hady Attia**.
Developed & designed by **Youssef Shrief**.

Built with React 18 + Vite. Ready to deploy on Netlify.

## Demo logins
- **Teacher:** teacher@special1.com / 123456
- **Student:** student@special1.com / 123456

---

## Deploy to Netlify

### Option A — Drag & drop (fastest, no account setup needed)
You need the **built** site for this. On your own computer:
1. Install Node.js 18+ from https://nodejs.org
2. In this folder, run:
   ```
   npm install
   npm run build
   ```
3. A `dist/` folder appears. Go to https://app.netlify.com/drop and drag the **`dist`** folder onto the page. Done.

### Option B — Connect a Git repo (recommended for updates)
1. Push this folder to a GitHub repository.
2. In Netlify: **Add new site → Import an existing project → pick the repo.**
3. Netlify reads `netlify.toml` automatically:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Click **Deploy.** Every future `git push` redeploys automatically.

### Option C — Netlify CLI
```
npm install
npm run build
npx netlify deploy --prod --dir=dist
```

---

## Run locally
```
npm install
npm run dev
```
Then open the printed local URL (usually http://localhost:5173).

## Project structure
```
index.html          App entry
netlify.toml        Netlify build + SPA redirect config
package.json        Dependencies (React, Vite, lucide-react)
vite.config.js      Vite + React plugin
src/main.jsx        React root
src/App.jsx         The full application (all 13 pages)
```

© Special 1 — Mr. Hady Attia · Developed & designed by: Youssef Shrief
