# JuneTrial - Static Site (Eleventy)

This project is a static, multi-page site for JuneTrial. It uses Eleventy to generate pages from the simple data files in `src/_data/`.

Development
1. Install dependencies:
   npm install

2. Run local dev server:
   npm start
   (Open http://localhost:8080)

Build (for production)
1. npm run build
2. The generated site will be in the `docs/` folder (ready for GitHub Pages).

Editing content
- All content is in `src/_data/` (vehicles.js, products.js, news.js, blogs.js, guides.js).
- Images are in `src/assets/images/...` and referenced by filename in the data files.

Deploy
- Push repo to GitHub and enable GitHub Pages to serve from the `main` branch `/docs` folder.