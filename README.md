# Scotchtown Dentistry — Website

A modern, responsive marketing website for **Scotchtown Dentistry** (Dr. Tomas A. Torres, Jr.) in Goshen, NY.

Built with **Vite + React + React Router + Tailwind CSS**.

## Pages & screens

| Route | Page |
|-------|------|
| `/` | Home — hero, features, about teaser, services, testimonials, hours, CTA |
| `/about` | About the practice & Dr. Torres, philosophy, values |
| `/services` | Services overview |
| `/services/:slug` | Detail page for each service (6 services) |
| `/new-patients` | First-visit steps, what to expect, insurance & financing, FAQ |
| `/contact` | Appointment request form, contact info, hours, Google map |
| `*` | Custom 404 |

### Services covered
General Dentistry · Cosmetic Dentistry · Teeth Whitening · Restorative Dentistry · Dental Implants · Emergency Dentistry

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Notes
- Photos load from Unsplash; the `<Img>` component falls back to a branded
  gradient if a photo is unavailable, so the layout never breaks.
- All practice content lives in `src/data.js` — update business info,
  services, hours, and testimonials there in one place.
- The contact form is a front-end demo. Wire `submit()` in
  `src/pages/Contact.jsx` to your form handler / scheduling system before launch.
- Deploys to Vercel/Netlify out of the box (SPA rewrites included).
