# Ashwin E — Personal Portfolio Website

A modern, responsive personal portfolio for a BCA 1st-Year Student (Work Integrated), Jain University.
Built with **HTML5 + CSS3 + vanilla JavaScript only** — no frameworks, no libraries, no build step.

## Folder structure

Keep exactly these files together in one folder:

```
portfolio/
├── index.html   ← page structure & content
├── style.css    ← all styling, colours, animations, responsiveness
├── script.js    ← all interactivity (menu, typing, filters, modal, form…)
├── ashwin-e-photo.jpg  ← hero profile photo
└── README.md    ← this guide (not needed by the website)
```

> If you prefer subfolders (`css/style.css`, `js/script.js`), you may move the
> files — just update the `<link href="style.css">` and `<script src="script.js">`
> paths at the top/bottom of `index.html` to match.

## How to run it

1. Keep `index.html`, `style.css` and `script.js` in the **same folder**.
2. Double-click `index.html` (or right-click → Open with → your browser).
3. No internet server or installation is needed. Everything works offline.

## Design

- Black + Green palette: `#000000`, `#0A0F0A`, `#00E676`, `#69F0AE`,
  text `#FFFFFF` / muted `#A9BCA9` (light mode is available via the sun/moon button).
- Sections: Home · About · Education · Skills · Achievements · Projects ·
  Certifications · Activities · Contact.
- Responsive for mobile, tablet and desktop (hamburger menu on mobile).

## How to customise

Search `index.html` for **`★ REPLACE`** — every spot that needs your real
information is marked. The short version:

| What | Where to edit |
|---|---|
| Name, college, intro | Hero section in `index.html` |
| Your photo | Already added as `ashwin-e-photo.jpg` — replace that file (same filename) to change it |
| GitHub / LinkedIn / email | `href` values in hero, contact and footer (search `github.com`, `linkedin.com`, `ashwin.e@example.com`) |
| About text | “About Me” section — rewrite in your own words |
| Education details & graduation year | Education timeline — replace the `[bracketed]` placeholders |
| Skills | Delete skill rows you haven't learned; add rows with a name + `--w` percentage (keep levels honest) |
| Typing phrases in hero | `phrases` array in `script.js` (section 6) |
| Resume download | `script.js` section 10 builds a text resume — replace its lines with your details, or link the button to a real PDF |
| Projects | Edit each `.project-card`: title, description, tech tags, GitHub URL. When a demo is live, replace `demo-btn` buttons with a real link |
| Certifications | Replace each placeholder card's title/issuer/date; “View Certificate” opens a preview popup (section 8 in `script.js`) |
| Activities timeline | Copy a `<li class="timeline-item">` block per activity |
| Contact form email | Change `ashwin.e@example.com` in `index.html` **and** in `script.js` (section 11) |

### Achievements — important

Every achievement card is labelled **“Sample placeholder”**. Do **not** present
them as real awards. When you genuinely earn something:

1. Copy one `<article class="achievement-card">` block in `index.html`.
2. Set `data-category` to one of: `academic`, `programming`, `project`,
   `event`, `learning`, `leadership`.
3. Edit the title, description, date/year, and proof link (`href`).
4. Remove the “Sample placeholder” badge.

The filter pills (All / Academic / Programming / …) then work automatically.

## JavaScript features (all vanilla, in `script.js`)

Responsive hamburger menu · smooth scrolling · scroll-reveal animations ·
active-nav highlighting · hero typing animation · dark/light toggle
(remembers your choice) · back-to-top button · achievement category filters ·
certificate preview modal · contact-form validation (with an honest
“open in my email app” fallback — no fake server sending) · resume download.

## Notes

- The contact form validates in the browser only; it does not send to a server.
- “Live Demo” buttons on unfinished projects explain that the demo is coming soon.
- Colours live in CSS variables at the top of `style.css` — change them once
  and the whole site updates.
