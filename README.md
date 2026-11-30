# Boitumelo Magashula — Portfolio

Personal portfolio for **Boitumelo Magashula, UI/UX Designer & Frontend Developer**.
Built with **React 19 + Vite 7 + Tailwind CSS 4**, animated with **Framer Motion** and CSS keyframes.

## Run it locally

Needs Node.js 20 or newer.

```bash
npm install
npm run dev       # http://localhost:5173 with hot reload
npm run build     # production build in /dist
npm run preview   # serve the production build at http://localhost:4173
```

## Editing content

**All text, links and image paths are in [`src/data/content.js`](src/data/content.js).**
You don't need to touch any component to change what the site says.

| What | Where in `content.js` |
|---|---|
| Hero headline, roles, card photos and captions | `hero` |
| Projects (title, category, year, screenshot, link, description, tools) | `projects` |
| Work experience | `experience` |
| Education | `education` |
| Tech stack groups | `techStack` |
| Certifications and events | `certifications`, `events` |
| About text, soft skills, languages | `about` |
| Email, phone, GitHub, LinkedIn | `contact`, `socials` |
| Footer lettering and credit line | `footer` |

### Project links

Each project has an `href`. Put the live URL there and the card opens it in a new tab:

```js
href: 'https://arms-frontend-roji.onrender.com/',
```

While `href` is `null`, the card shows "Live link coming soon" instead of a broken link.

### Swapping images

Images live in `public/` and are referenced from the site root (`public/images/x.webp` becomes `/images/x.webp`).

- **Hero photos:** `public/images/boitumelo-1.webp`, `-2.webp`, `-3.webp`. Portrait 3:4 works best (e.g. 600×800).
- **About photo:** `public/images/boitumelo-about.webp`
- **Project screenshots:** `public/images/projects/`. Use 16:10 (e.g. 1600×1000). The top of the image is kept when cropping.
  The Tshwane Bus, Biometric and Timetable images are SVG mock-ups drawn from the Figma designs. Replace them with real screenshots and update `image:` in `content.js`.
- **Social preview:** `public/og-image.jpg` (1200×630).
- **Logo:** the BM monogram is a vector in [`src/components/Logo.jsx`](src/components/Logo.jsx). It uses `currentColor`, so set `--logo-color` to change it (black by default, `#fff` on dark surfaces).
- **Favicon:** [`public/favicon.svg`](public/favicon.svg) uses the same path. It is black in a light browser theme and white in a dark one. PNG/ICO fallbacks (`favicon.ico`, `favicon-32*.png`, `apple-touch-icon.png`) cover Safari, iOS and older browsers.

Prefer **WebP** for photos. To convert, use [squoosh.app](https://squoosh.app) or run `npx sharp-cli -i photo.jpg -o photo.webp`.

### CV download

Put your CV at `public/Boitumelo_Magashula_CV.pdf`. The **Download CV** button in the Contact section appears automatically once the file is there.

## Features

- **Custom cursor:** a coral dot with a fading comet trail. It grows over links and shows a label ("Open live site ↗", "Send an email") over elements with `data-cursor-label="…"`. It only runs for a mouse. Touch and pen devices keep the normal cursor, and pressing Tab hands back the native cursor and focus rings.
- **Hero:** the light-blue box flaps open and three photo cards rise out. Click a photo to unbox it: the 1st lands left of the box, the 2nd right, the 3rd in front. Click it again to put it back. Positions are in `CARD_LAYOUT` in `src/components/Hero.jsx`.
- **Pause animations:** the toggle under the hero freezes all motion and is remembered for the browser session. If the OS "reduce motion" setting is on, the site starts static.
- **Accessibility:** skip link, semantic landmarks, alt text, visible focus states, keyboard-friendly mobile menu (Esc closes it).
- **SEO:** meta description, Open Graph and Twitter tags, JSON-LD `Person` data, favicon.

## Deploying

Set your live URL in `.env` first so social previews use an absolute image URL:

```
VITE_SITE_URL=https://your-site.vercel.app
```

**Vercel:** import the GitHub repo at vercel.com/new. It detects Vite automatically (build command `npm run build`, output `dist`). Add `VITE_SITE_URL` under Project → Settings → Environment Variables.

**Netlify:** "Add new site → Import from Git", build command `npm run build`, publish directory `dist`. Add `VITE_SITE_URL` under Site configuration → Environment variables.

The site is a single page, so no redirect rules are needed.

## Project structure

```
public/            images, favicon, og-image (served as-is)
src/
  data/content.js  ← all editable content
  components/      Header, Hero, Projects, Experience, Education, TechStack,
                   Certifications, About, Contact, Footer, SiteCursor, …
  lib/motion.js    pause / reduced-motion state
  index.css        design tokens (colours, fonts) and all styles
```

Colours and fonts are defined once at the top of `src/index.css` (`@theme`). Change them there.
