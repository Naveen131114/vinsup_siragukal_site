# Vinsup 4th Anniversary – Event Promotion Website

React + Vite + Tailwind CSS v4. Black & gold premium theme, fully responsive.

## Run it
```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files in /dist (upload to Netlify / Vercel / Hostinger)
```

## Fill in your content — edit ONE file: `src/data/eventData.js`
- Chief guest names & designations (3 for Career Guidance, 5 for Runway Sparks)
- Venue address, Google Maps link, phone, email, Instagram page
- The 3 Google Form links (`url`). Optional `embed` link opens the form in a pop-up inside the site
  (Google Form → Send → `<>` embed → copy the `src="..."` link)
- The 5 Instagram reel links (e.g. `https://www.instagram.com/reel/ABC123xyz/`)

## Add your images to `public/images/`
| File | What |
|---|---|
| `logos/vinsup-infotech.png` | Vinsup Infotech logo (square, transparent PNG best) |
| `logos/vinsup-fashion-academy.png` | Vinsup Fashion Academy logo |
| `guests/it-1.jpg` … `it-3.jpg` | Career Guidance chief guests (portrait 4:5, ~800×1000) |
| `guests/runway-1.jpg` … `runway-5.jpg` | Runway Sparks chief guests |
| `og-cover.jpg` | Image shown when the link is shared on WhatsApp (1200×630) |

Until a photo is added, the site shows a gold monogram in its place — nothing breaks.
Tip: crop the guest photos out of your invitation designs.
