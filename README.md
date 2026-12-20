# OSHADHA VENON — Web Design & Development

A premium, fully responsive personal-brand website in the signature
**Black & Gold** identity, with a complete **Dark / Light theme system**.

Built with plain HTML, CSS and vanilla JavaScript — no frameworks, no build
step, no unnecessary dependencies. Ready to deploy on **GitHub Pages**.

## Run it locally

Open `index.html` in a browser, or serve the folder with any static server:

```bash
npx serve .
# or
python -m http.server 8000
```

## Deploy to GitHub Pages

1. Create a repository and push these files (`index.html` at the root).
2. In the repository settings go to **Pages** → Source: **Deploy from a branch**.
3. Select branch `main`, folder `/ (root)`, and save.
4. Your site is live at `https://<username>.github.io/<repository>/`.

The empty `.nojekyll` file is included so GitHub Pages serves every asset
exactly as-is.

## Before going live

### 1. Contact email (set)

The contact form opens **Gmail (Google) compose** in a new tab with the
visitor's enquiry pre-filled, addressed to:

```js
const CONTACT_EMAIL = "egovellepola@gmail.com";
```

(set at the top of `assets/js/main.js` — enquiries arrive at this address.
It is not displayed as text on the page itself.)

### 2. Logo (original artwork — do not modify)

The site uses the **original OSHADHA VENON logo exactly as provided** —
`assets/images/logo-original.png` (a byte-identical copy of
`OV_Oshadha_Venon_Logo_Transparent.png`, 1536 × 1024). It is displayed
unchanged in the header, footer and favicon, on a light plate so its black
lettering stays readable in both dark and light themes. Please do not
redraw, recreate or edit this file; if you ever update the logo, replace
the file with the new original artwork under the same name.

## Project images

Four Black & Gold promotional artworks live in `assets/images/`:

| File | Used for |
| --- | --- |
| `hero-workspace.png` | Hero banner — web design workspace |
| `development.png` | Development showcase & portfolio |
| `uiux.png` | About section & UI/UX showcase |
| `responsive.png` | Responsive showcase & portfolio |

They are high-resolution PNG photographs, displayed responsively with lazy loading below the fold.
To use photographic versions instead, drop in your generated images, update
the `<img src>` / `image:` paths to the new filenames (e.g.
`hero-workspace.jpg`), and the layout adapts unchanged.

## Adding portfolio projects

Projects are stored in one editable list at the top of `assets/js/main.js`
(`const PROJECTS = [...]`). Copy any entry, change the title, description,
image path, tags and `category`, and it appears in the grid automatically —
filters and the details popup pick it up with no further code changes.

Valid categories (matching the filter buttons in `index.html`):
`web-design`, `ui-ux`, `development`, `responsive`.

## Features

- **Dark / Light themes** — toggle in the header, smooth transitions,
  remembered across visits via `localStorage`, applied before first paint
  (no flash). Respects the visitor's OS preference on first visit.
- **Sections** — Hero, About, six Services, filterable Portfolio with
  project details dialog, 4-step Process, Technologies, FAQ accordion,
  validated Contact form, CTA band and footer.
- **Responsive, mobile-first** — hamburger menu on mobile, fluid layouts
  tested at phone, tablet and desktop widths.
- **Accessible** — skip link, ARIA states on menus/accordions/filters,
  visible focus rings, keyboard-friendly dialog, `prefers-reduced-motion`
  support.
- **SEO-ready** — semantic landmarks, meta/Open Graph tags, JSON-LD
  `ProfessionalService` schema, descriptive headings and alt text.
- **Performance** — system-light stack, lazy-loaded below-fold images,
  `fetchpriority` on the hero image, with images sized via CSS aspect ratios.

## File structure

```
.
├── index.html                  # Page structure & content
├── assets/
│   ├── css/
│   │   └── style.css           # Design tokens (dark/light), components, responsive
│   ├── js/
│   │   └── main.js             # Theme, nav, portfolio data, FAQ, form
│   └── images/
│       ├── logo-original.png   # Original OSHADHA VENON logo (unchanged)
│       ├── hero-workspace.png
│       ├── development.png
│       ├── uiux.png
│       └── responsive.png
├── .nojekyll                   # GitHub Pages
└── README.md
```
