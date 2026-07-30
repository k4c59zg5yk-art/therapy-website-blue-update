# Maddy Monti Therapy — Website

A complete, responsive React + Vite website for Maddy Monti's private therapy practice,
built from the provided page screenshots.

## 1. Visual analysis of the screenshots

## 0. Latest update (logo swap, navy theme follow-ups)

- **Logo:** `src/assets/maddy-monti-logo.png` is now your exact uploaded PNG (the
  "Maddalena Monti, LCSW" navy banner with eucalyptus corners), used as-is per your
  request — not redrawn. It's displayed at 64px tall in the header; the source file was
  downscaled from its original screenshot resolution (846KB → ~130KB) purely for faster
  page loads, with no visible quality loss at that display size.
- **Contact buttons:** the homepage hero "Contact" button was using a plain `<a>` tag,
  which worked but triggered a full page reload. It now uses React Router's `<Link>`,
  so every "Contact" button (header, mobile menu, hero) does a proper client-side
  navigation to `/contact` — verified by an automated click-through test.
- **Button font — Canela:** Canela is a licensed commercial typeface (Commercial Type
  foundry) and is **not available on Google Fonts** or any free CDN — it can't be
  embedded without a license. `src/index.css` is wired up so that if you own a license,
  you just drop the font files into `src/assets/fonts/` and uncomment the `@font-face`
  block at the top of the file; every button will pick it up automatically via the
  `--font-buttons` variable. Until then, buttons fall back to **Fraunces**, a free serif
  with a similarly warm, editorial character, so the site still looks intentional in the
  meantime.
- **Eucalyptus accents:** a new reusable `EucalyptusAccent` component adds soft green
  eucalyptus branch illustrations (distinct from the navy/slate palette, echoing your
  logo's corner vines) as accent color throughout the site — in the corner of every
  page's hero section, in both corners of the footer, and the small divider icon under
  hero intros was restyled from an abstract dot pattern into a tiny eucalyptus sprig.
  All instances are low-opacity and `aria-hidden`, so they stay decorative and don't
  interfere with text contrast or screen readers.

## 1. Visual analysis of the screenshots

| # | Screenshot | Route | Key elements identified |
|---|---|---|---|
| 1 | Homepage | `/` | Full-bleed hero (text left / photo right), 4-column "My Therapy Approaches" row with icon + Learn More buttons, 3-column intro/testimonial section, compact FAQ preview |
| 2 | About | `/about` | Split hero with divider, sticky portrait + long-form bio copy, 5-column "At the heart of our work" values row |
| 3 | Specialties/Who I Work With | `/specialties` | Split hero, 4-column specialty list (icon + bullet list), 4-column "Who I Work With" card grid on tinted background, closing italic quote strip |
| 4 | Approaches & Insurance Information | `/approaches-insurance` | Split hero, 4 stacked horizontal approach rows (icon, text, external "Learn more at…" link, Learn More button), Insurance section with supporting image |
| 5 | FAQs | `/faqs` | Split hero, numbered (01–09) accordion list with plus/minus toggle and thin dividers |
| 6 | Contact | `/contact` | Split hero, two-column layout: contact form (left) + "Other Ways to Connect" info list with icons (right), closing reassurance strip |

Shared across every page: white sticky header with logo, centered nav, sage "Contact" button,
and a sage-green footer with phone/address/copyright, centered.

Palette, type, spacing, and card treatments follow the brief's approximate palette and were
tuned by eye against the screenshots (sage greens, cream/warm-white backgrounds, thin
`#DDDCD6` dividers, `Playfair Display` headings over `Inter` body copy).

## 2. Project file tree

```
maddy-monti-therapy/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── assets/
    │   ├── maddy-monti-logo.png
    │   ├── home-hero.jpg
    │   ├── about-hero.jpg
    │   ├── about-portrait.jpg
    │   ├── specialties-hero.jpg
    │   ├── approaches-hero.jpg
    │   ├── insurance-detail.jpg
    │   ├── faqs-hero.jpg
    │   └── contact-hero.jpg
    ├── components/
    │   ├── Header.jsx / Header.css
    │   ├── Footer.jsx / Footer.css
    │   ├── PageHero.jsx / PageHero.css
    │   ├── DecorativeDivider.jsx / DecorativeDivider.css
    │   ├── TherapyApproachCard.jsx / .css
    │   ├── ApproachRow.jsx / .css
    │   ├── SpecialtyColumn.jsx / .css
    │   ├── AudienceCard.jsx / .css
    │   ├── FAQAccordion.jsx / .css
    │   ├── FAQItem.jsx / .css
    │   ├── ContactForm.jsx / .css
    │   ├── ContactInfoItem.jsx / .css
    │   └── ScrollToTop.jsx
    └── pages/
        ├── Home.jsx / Home.css
        ├── About.jsx / About.css
        ├── Specialties.jsx / Specialties.css
        ├── ApproachesInsurance.jsx / ApproachesInsurance.css
        ├── FAQs.jsx / FAQs.css
        └── Contact.jsx / Contact.css
```

## 3. Installation

```bash
npm install
```

## 4. Run (development)

```bash
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173`).

To build and preview a production bundle:

```bash
npm run build
npm run preview
```

## 5. Image replacement instructions

None of the photos are real — they are clearly labeled placeholder images (soft
sage/cream gradient with a text label describing what should go there), because no
photos were provided in the upload beyond the logo. To replace them:

1. Drop your real photo into `src/assets/`, keeping the **same filename** (e.g.
   `home-hero.jpg`) — the imports in every page file won't need to change. Or use a new
   filename and update the corresponding `import` line at the top of that page's `.jsx`
   file.
2. Recommended aspect ratios (matching what's already coded):
   - `home-hero.jpg`, `about-hero.jpg`, `specialties-hero.jpg`, `approaches-hero.jpg`,
     `faqs-hero.jpg`, `contact-hero.jpg` — landscape, roughly 3:2
   - `about-portrait.jpg` — portrait, roughly 4:5
   - `insurance-detail.jpg` — roughly 4:3
3. The logo (`maddy-monti-logo.png`) was rasterized from the script-style "Maddy Monti"
   logo built earlier in our conversation (with the eucalyptus corner accents removed for
   a clean crop). If you have a different/official logo file, replace
   `src/assets/maddy-monti-logo.png` with it — the header will pick it up automatically.
   For best results use a transparent-background PNG or SVG.

## 6. Contact form email integration instructions

**Important:** plain frontend code (HTML/JS running in a visitor's browser) cannot
securely send email on its own — there's no SMTP access in a browser. `ContactForm.jsx`
is built to `fetch()` a configurable endpoint; you need to connect one of the following
services. Full explanation is also included as comments directly above `FORM_ENDPOINT`
in `src/components/ContactForm.jsx`.

**Option A — Formspree (fastest):**
1. Create a form at https://formspree.io and copy your form ID.
2. In `src/components/ContactForm.jsx`, set:
   ```js
   const FORM_ENDPOINT = 'https://formspree.io/f/your-form-id'
   ```
3. Done — Formspree emails submissions to your inbox.

**Option B — Netlify Forms (if hosting on Netlify):**
1. Add `data-netlify="true"` and a hidden `<input type="hidden" name="form-name" value="contact" />`
   to the `<form>` in `ContactForm.jsx`.
2. Netlify detects and captures the form at deploy time — no `fetch()` call needed.

**Option C — EmailJS (send straight from the browser):**
1. `npm install @emailjs/browser`
2. Create a service + template at https://www.emailjs.com.
3. Replace the `fetch()` call in `handleSubmit` with `emailjs.send(...)` using your
   service ID, template ID, and public key.

**Option D — Custom backend:**
Point `FORM_ENDPOINT` at your own API route (e.g. `/api/contact`) that validates input
server-side and sends email via a provider like Postmark, SendGrid, or Resend.

Until one of these is configured, submitting the form will show a clear error message
explaining it isn't connected yet — it will never silently pretend to succeed.

## 7. Checklist confirming routes and interactions

- [x] `/` renders the homepage with hero, approaches grid, intro/testimonial, FAQ preview
- [x] `/about` renders hero, bio, and 5-column values grid
- [x] `/specialties` renders specialties grid, "Who I Work With" grid, closing quote
- [x] `/approaches-insurance` renders 4 approach rows + insurance section
- [x] `/faqs` renders numbered 01–09 accordion
- [x] `/contact` renders form + contact info list
- [x] Shared `Header` and `Footer` render identically on every route
- [x] Active nav link underlines in sage green on the current route
- [x] Mobile hamburger menu opens/closes and is keyboard reachable
- [x] FAQ accordion toggles open/closed with correct `aria-expanded` state (tested)
- [x] External approach links open in a new tab with `rel="noopener noreferrer"` (tested)
- [x] Contact form shows validation errors on empty required fields (tested)
- [x] Contact form shows a clear, honest status message until an email service is wired up
- [x] `npm run build` completes with no errors and no missing imports
- [x] No console errors from application code (the only network failure seen in this
      sandbox was Google Fonts being blocked by *this sandbox's* outbound network rules —
      not a code issue; it will load normally in your browser or on a deployed site)
