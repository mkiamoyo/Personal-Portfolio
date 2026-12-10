# Mari Krisha Iana Amoyo | Personal Portfolio

MOBPROG midterm project (Asia Pacific College). A northern-lights themed personal profile built with React, mixed with the APC blue (`#003366`) and gold (`#F2A900`) colors.

## Run locally

```bash
npm install
npm run dev      # development
npm run build    # production build
```

Deploy on Vercel (`vercel.json` rewrites all routes to `index.html` so `/gallery` and `/contact` work on refresh).

## Pages

- `/` Home (Hero, About, Skills, Projects with filter and modal)
- `/gallery` Picture gallery (reusable `GalleryCard`, category filter, keyboard lightbox)
- `/contact` Contact / Survey / Guestbook form (no data is saved)
- `/credits` Resource documentation table

## Replacing placeholders

- Gallery: replace `public/gallery/photo-01.svg` to `photo-12.svg` (or edit `src/data/galleryData.js`).
- Profile photo: `public/images/profile-placeholder.svg`.

## Personal research features

1. Theme persistence with `localStorage` (try/catch safe) via `useReducer` + Context.
2. Accessible lightbox: portal, Escape to close, arrow-key navigation, focus restore.
3. Cinematic intro and animated aurora with `prefers-reduced-motion` support.

## Resources

See the in-site `/credits` page (React, Vite, React Router, Sass, react-icons, Google Fonts, W3C validators).
