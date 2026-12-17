# Engineered by Likhith — portfolio

React + TypeScript + Vite static site. No backend, database or API key. Content comes only from the resume (`src/data.ts`).

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview
```

## Deploy free on GitHub Pages
1. Create an empty repo on GitHub, then:
```bash
git init && git add . && git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

Vercel/Netlify also work: build command `npm run build`, output `dist`.

## Edit content
- `src/data.ts` — profile, projects, experience, skills, architecture diagrams, GitHub link (`profile.github`, currently empty → hidden).
- `src/assistant.ts` — rule-based answers for the terminal `ask` command (no external AI).
- Replace `public/Likhith_Kumar_Resume.pdf` to update the download.
- For a proper social preview, set an absolute `og:image` URL in `index.html` after you know your site URL.
