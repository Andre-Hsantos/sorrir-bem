---
name: Sorrir Bem Odontologia
direction: canon (básico elegante)
---

# Design: Sorrir Bem Odontologia (v3, básico elegante)

Built in `index.html`, `styles.css`, `main.js`. Earlier versions kept in `versoes/`.

## Colour

| Token | Value | Role |
|---|---|---|
| `--white` | `#ffffff` | main ground |
| `--soft` | `#f8f3f2` | alternating sections, field fills |
| `--blush` | `#f6e6e8` | icon discs, tags |
| `--ink` | `#2b2226` | every title (one colour) |
| `--text` | `#5c5155` | body |
| `--muted` | `#6f6468` | small print |
| `--line` | `#ece3e2` | borders, dividers |
| `--rose` | `#a0505a` | brand accent: primary buttons, icons, marquee, CTA panel, labels |
| `--rose-dark` | `#86404a` | hover, links |
| `--gold` | `#c49a5c` | details only: label rule, marquee diamonds, dashed ring, topbar icons |
| `--plum` | `#3a2a30` | topbar, facts strip, footer |

## Type

- Everything in **Poppins**: titles 600 (h1 38–62px, h2 30–44px, h3 17–20px), body 400 16–18px, labels 600 13px uppercase with a gold rule.
- **Cormorant Garamond** 500 only in the "Sorrir Bem" wordmark.
- **Pinyon Script** only in Dra. Jéssica's signature.

## Shape and depth

- Radius: 16–28px on cards and photos, pills on buttons and tags; the hero portrait in an arch.
- One shadow scale (`--shadow`, `--shadow-lg`), offset downward, soft.

## Components

Topbar · sticky white nav · split hero (text left, portrait on rose circle right, name badge) · booking bar (name, treatment, day, period → WhatsApp) · about with photo collage and turning seal · rose marquee · four service cards with drawn line icons and tags · gallery + plum facts strip · FAQ accordions · contact card with live hours and street map · rose CTA panel · plum footer · mobile floating CTA.

## Motion

Quiet only: hover lift on cards and buttons, image zoom in the gallery, service marquee (pauses on hover), seal rotation. All stop under `prefers-reduced-motion`.

## Image provenance

All photographs are the clinic's own (Instagram exports in `imagens/`), cropped: `img/dra-jessica.jpg`, `img/dra-jessica-tablet.jpg` (frame from a post video), `img/recepcao-letreiro.jpg`, `img/sala-de-espera.jpg` (old brand sign cropped out), `img/equipe.jpg`, `img/logo-*.jpg`. Map: OpenStreetMap data baked in `img/mapa.json`.
