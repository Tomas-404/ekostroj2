---
name: EKOSTROJ s.r.o.
description: A clean, bright contractor site. White and warm-grey sections, a charcoal strip and footer, one brand red from the logo.
colors:
  red: "#d02828"
  red-dark: "#a81f1f"
  red-tint: "#fbeaea"
  yellow: "#ffb400"
  ink: "#2a2624"
  text: "#4a4542"
  muted: "#6b6562"
  line: "#e7e2de"
  bg: "#ffffff"
  tint: "#f6f4f2"
  dark: "#2f2b2a"
  dark-2: "#242120"
  on-dark: "#d9d4d0"
typography:
  display:
    fontFamily: "Raleway, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(36px, 5.4vw, 64px)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
    fontFeature: "lnum"
  headline:
    fontFamily: "Raleway, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.4vw, 42px)"
    fontWeight: 800
    lineHeight: 1.2
    fontFeature: "lnum"
  title:
    fontFamily: "Raleway, Segoe UI, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 800
    lineHeight: 1.2
    fontFeature: "lnum"
  body:
    fontFamily: "Open Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Raleway, Segoe UI, system-ui, sans-serif"
    fontSize: "14.5px"
    fontWeight: 700
    lineHeight: 1.3
  label-caps:
    fontFamily: "Open Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  sm: "8px"
  lg: "12px"
  pill: "999px"
  circle: "50%"
spacing:
  gutter: "clamp(18px, 4vw, 32px)"
  section: "clamp(64px, 8vw, 104px)"
  wrap: "1200px"
  grid-sm: "16px"
  grid: "24px"
  head-gap: "52px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "{colors.bg}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.red-dark}"
    textColor: "{colors.bg}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bg}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-ghost-hover:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
  button-white:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.red}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-white-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.red}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  filter-pill:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  filter-pill-active:
    backgroundColor: "{colors.red}"
    textColor: "{colors.bg}"
  icon-badge:
    backgroundColor: "{colors.red-tint}"
    textColor: "{colors.red}"
    rounded: "{rounded.circle}"
    size: "60px"
  card:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: "34px 26px 28px"
  why-box:
    backgroundColor: "{colors.red}"
    textColor: "{colors.bg}"
    rounded: "{rounded.lg}"
    padding: "34px 32px"
  input:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
  topbar:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.on-dark}"
    height: "42px"
  header:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    height: "80px"
  footer:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.on-dark}"
---

# Design System: EKOSTROJ s.r.o.

## Overview

**Creative North Star: "The Reliable Local Contractor"**

A conventional, bright company site built for trust through clarity. White and very light warm-grey sections alternate under a charcoal contact strip; a single brand red, taken from the logo's field, carries every action, active state, accent rule and icon. Real job and machine photographs do the persuading; the interface stays quiet, rounded and soft-shadowed around them.

The world follows the user's binding reference (a clean, bright regional contractor site): a full-bleed photo hero with a dark left-weighted overlay, a red box and white icon cards overlapping its bottom edge, centered section titles with a short red underline, and icon card grids. Density is moderate, rhythm is generous and even. An earlier conceptual direction ("aggregate yard", stencil type, dark earth palette) was tried and rejected; nothing from it carries over.

**Key Characteristics:**
- White and warm-grey (`tint`) sections, charcoal only at the top strip and footer.
- One accent: brand red. Logo yellow appears only as a tiny detail.
- Raleway extra-bold headings over Open Sans body, lining numerals everywhere numbers matter.
- Gently rounded cards (12px), pill buttons, round tinted icon badges.
- Soft, warm, neutral shadows; nothing hard-edged.
- Authored inline line icons (24px grid, 1.8 stroke, round caps and joins).

## Colors

A white-and-warm-grey neutral field with one strong brand red and a pinch of logo yellow.

### Primary
- **EKOSTROJ Red** (`red`): primary buttons, active nav underline and text, section-title underlines, why-us box, CTA band, filter and tab selected state, prices and calculator results, icon strokes inside badges, scroll-to-top button. White text on it passes AA.
- **Deep Brick Red** (`red-dark`): hover/pressed state of red fills and links; form error text.
- **Blush Tint** (`red-tint`): resting fill of round icon badges and the FAQ plus, error status background, map-placeholder hover.

### Secondary
- **Logo Yellow** (`yellow`): the excavator outline in the logo mark, the icons in the dark top strip, and the keyboard focus outline on red or charcoal surfaces (on white and light grey the focus ring is ink with a white halo). Never a fill, never text.

### Neutral
- **Warm Ink** (`ink`): headings, nav links, labels, table row heads.
- **Warm Body Grey** (`text`): running text.
- **Muted Grey** (`muted`): card descriptions, section subtitles, table headers, fine print.
- **Hairline** (`line`): 1px card borders, table rules, mobile nav dividers.
- **White** (`bg`): page and card surface.
- **Warm Mist** (`tint`): alternating section background, tab track, calculator summary, burger button, image placeholders.
- **Charcoal** (`dark`): top contact strip, footer, hero fallback.
- **Deep Charcoal** (`dark-2`): footer bottom bar.
- **Fog** (`on-dark`): text and links on charcoal.

### Named Rules
**The One Red Rule.** Red is the only accent and the only action color. Every clickable primary thing, every selected state and every accent rule is red; nothing else competes.

**The Yellow Pinch Rule.** Yellow belongs to the logo. Outside the logo it appears only as small icons on charcoal and as the focus outline on red or charcoal surfaces.

## Typography

**Display Font:** Raleway (self-hosted variable woff2, 400–900, latin + latin-ext), fallback Segoe UI, system-ui
**Body Font:** Open Sans (self-hosted variable woff2, 300–800, latin + latin-ext), fallback Segoe UI, system-ui

**Character:** Raleway's extra-bold geometric headings give the firm a confident, contemporary voice; Open Sans keeps body copy plain and highly legible on phones.

### Hierarchy
- **Display** (800, clamp(36px, 5.4vw, 64px), 1.1, -0.01em): hero headline only, white, max 18ch. Mobile clamp(34px, 9.4vw, 44px).
- **Headline** (800, clamp(30px, 3.4vw, 42px), 1.2): section titles, centered with a red underline. Subpage h1 uses clamp(30px, 4vw, 42px).
- **Title** (800, 16–22px, 1.2): card, step, FAQ and info headings (why cards 19px, fleet 17px, calculator 22px). Service-card titles are uppercase 16.5px with 0.03em tracking.
- **Body** (400, 16px, 1.7): running text; 15–15.5px in cards; 15.5px base under 720px. Hero subline is 300 weight, clamp(17px, 1.6vw, 20px), max 40ch. Section subtitles 17px muted.
- **Label** (Raleway 700, 14.5–15px): buttons, nav, form labels, tabs, filter pills, inline links.
- **Label caps** (Open Sans 700, 12.5px, 0.08em, uppercase): table column headers only.

### Named Rules
**The Lining Numerals Rule.** Raleway defaults to old-style figures; every heading, button, price, counter and step number forces `lining-nums`, and price/calculator figures add `tabular-nums`. Numbers are the product here (prices, tonnage, phone).

## Layout

A centered 1200px content column with fluid gutters (clamp(18px, 4vw, 32px)). Sections stack full-width with even vertical padding (clamp(64px, 8vw, 104px)), alternating white and `tint`. Section heads are centered, max 640px, 52px above their content (36px on mobile).

Grids: why-us 1.35fr + three equal cards; services, fleet and gallery four columns; steps four columns joined by a dashed connector; about, prices (1.25fr/1fr) and contact (1fr/1.3fr) two columns. Gaps sit on 16 / 22 / 24 / 28 / 32px.

Breakpoints:
- **1180px:** nav tightens and drops its call button; why box spans a full row above three cards; services, fleet and gallery go to three columns.
- **960px:** burger menu with a dropdown panel; about, prices and contact stack; steps 2×2 without connector; footer two columns.
- **720px:** hero bottom-aligned with a vertical overlay and full-width stacked buttons; why cards become horizontal rows; service cards become icon-left list rows; steps become a vertical timeline; filters scroll horizontally; fleet two columns; gallery two columns with captions always visible; single-column footer; floating call button appears bottom-left.
- **360px:** fleet single column; top-strip e-mail hidden.

## Elevation & Depth

A light hybrid: most surfaces are white cards on white or `tint`, lifted by soft warm-neutral two-layer shadows (tinted from `ink`, never pure black). Shadows grow on hover together with a 4px lift. The overlapping why-us row is the one structural use of depth, pulling the cards over the hero's bottom edge (-96px, -80px on mobile).

### Shadow Vocabulary
- **Rest** (`box-shadow: 0 2px 6px rgba(42,38,36,.05), 0 10px 30px rgba(42,38,36,.08)`): fleet cards, panels, FAQ items, about photo.
- **Raised** (`box-shadow: 0 4px 10px rgba(42,38,36,.07), 0 18px 44px rgba(42,38,36,.13)`): why box and cards, hovered cards, floating buttons, about badge, viewer controls.
- **Button** (`box-shadow: 0 6px 16px rgba(42,38,36,.18)`): red primary button only.
- **Header scrolled** (`box-shadow: 0 6px 24px rgba(42,38,36,.1)`): sticky header once the page scrolls.

### Named Rules
**The Soft Lift Rule.** Depth is soft and warm: blurred ink-tinted shadows and small vertical lifts. No hard offset shadows, no black shadows.

## Shapes

Gently rounded everywhere: 12px on cards, panels, photos, FAQ items and the red why box; 8px on inputs, the burger, status messages and the calculator summary; full pills on all buttons, filter pills, chips and the price tab track; perfect circles on icon badges, step numbers, the FAQ plus and floating buttons. Borders are 1px `line` hairlines on outlined cards; red appears as 2–3px rules (title underline 56×3px, footer heading 34×2px, nav underline 2px, price-group rule 2px). The CTA band carries one faint decorative ring (50px white at 6% opacity).

Icons are an authored inline SVG sprite on a 24px grid: `stroke: currentColor`, stroke-width 1.8 (1.6 inside badges, 2.2 for the FAQ plus), round caps and joins, no fills. Sized at 1.15em inline, 24–32px in badges.

## Components

### Buttons
Confident, rounded, unmistakably clickable.
- **Shape:** full pill (999px), 2px border slot, Raleway 700 15px, icon gap 0.55em.
- **Primary (red):** red fill, white text, 12px 24px (large 15px 30px), button shadow. Hover: `red-dark` and 1px lift.
- **Ghost:** white 2px outline on the hero photo; hover fills white with ink text.
- **White:** white fill with red text on red surfaces (why box, CTA band); hover inverts to ink.
- **Outline:** red border and text on light pages (404); hover fills red.
- **Focus:** 3px yellow outline, 2px offset.

### Chips (filters, tabs, calculator options)
- **Filter pills:** white, 1px `line` border, ink Raleway 700 14.5px; hover red border and text; pressed state red fill, white text.
- **Price tabs:** segmented pill track in `tint` with 5px inset; selected tab red fill, white text. Stacks vertically with 6px radii under 720px.
- **Calculator chips:** 8px 14px pills with a `#d6d0cb` border; checked fills red.

### Cards / Containers
- **Corner Style:** 12px.
- **Service card:** white, 1px `line` border, centered badge + uppercase title + muted text + red arrow link; hover lifts 4px, gains the raised shadow, border clears, badge flips to red fill with white icon.
- **Fleet card:** white, rest shadow, machine photo `contain`ed on white (16:10, 14px inset) so cut-out machines sit cleanly; price in red Raleway 800.
- **Why card:** white, raised shadow, badge + title + muted text, overlapping the hero.
- **Info card:** horizontal row, 56px badge, 1px `line` border.
- **Panel:** white, rest shadow, padding clamp(22px, 3vw, 34px) for the price ledger and calculator.

### Inputs / Fields
- **Style:** white, 1px `#d6d0cb` border, 8px radius, 12px 14px padding, ink text; labels Raleway 700 14.5px above, optional hints in small muted Open Sans.
- **Focus:** border turns red plus a 3px red halo at 15% opacity.
- **Error:** red border, `#fffafa` fill, `red-dark` message below. Success status uses a green tint panel; error status uses `red-tint`.
- **Range:** 6px track filled red to the value, white thumb with a 3px red ring.

### Navigation
- **Top strip:** charcoal, 42px, 13.5px Fog text, yellow line icons for phone, e-mail, hours.
- **Header:** sticky white bar, 80px (70px under 960px), logo left: the client's large logo file alone (img/logo-170.jpg, no wordmark), 170px square hanging below the bar over the hero with a deep soft shadow (104px under 960px, 92px under 720px); once the page scrolls past 44px (and while the mobile menu is open) it fades out and the client's separate small logo (img/logo-62.jpg, 62px, 54px on mobile) fades in, with the name "Ekostroj s.r.o." (Raleway 800, 22px, one line, in the client's own casing, never uppercase) appearing beside it; the footer keeps an 84px logo plus the same "Ekostroj s.r.o." name; the favicon is a 32px downscale of the large logo, which is also the apple-touch icon, anchor links right in Raleway 700 15px ink. Hover and active turn red; active also draws a 2px red underline that scales in from the center. A small red call pill sits at the end above 1180px.
- **Mobile:** 46px `tint` burger morphing to an X; white dropdown panel with full-width rows divided by hairlines, call button below.
- **Footer:** charcoal, four columns, white headings with a 34px red rule, links prefixed with a small red chevron; `dark-2` bottom bar.

### Photo Hero
Full-bleed job photo (object-position 60% 50%), min-height clamp(520px, 78vh, 720px), under a horizontal dark gradient weighted left (86% to 25% opacity) so white type reads on the left. Under 720px the overlay turns vertical and darkens toward the bottom where the text sits. Headline, subline and actions rise in on load (0.8s, staggered 0.12s).

### Section Title
Centered Raleway 800 title with a 56×3px red underline centered beneath (left-aligned in the about block), muted 17px subtitle below. This is the only heading ornament.

### Steps
Four circular 64px numbers (white with red 2px ring, the last solid red) haloed by an 8px `tint` ring and joined by a dashed `#d8cfca` line; vertical dashed timeline on mobile.

### Price Ledger and Calculator
A tabbed price table: uppercase muted column heads, hairline rows, group rows with a 2px red rule, prices right-aligned in red Raleway 800 with tabular lining figures. Beside it the calculator: selects, chip options, range slider, and a `tint` summary with large Raleway 900 totals (the final one red).

### Red CTA Band
Full-width red band, 56px padding, white headline and text left, white and ghost pill buttons right, one faint ring decoration.

### Gallery and Viewer
Four-column 4:3 photo grid with 12px corners; hover zooms the image to 1.06 over 0.5s and slides up a dark gradient caption. Opens a native dialog viewer (near-black, 12px radius, 88% dark backdrop) with round white prev/next/close buttons that turn red on hover.

### FAQ Accordion
White rounded items with rest shadow, Raleway 700 17px questions, a 30px round `red-tint` badge with an SVG plus at the right that rotates 45° and fills red when open; the open question turns red.

### Floating Buttons
48px red round scroll-to-top (bottom-right) and, under 720px, a 56px red round call button (bottom-left); both fade and rise in once past the hero.

### Motion
Ease `cubic-bezier(.22,.61,.36,1)`. Sections reveal on scroll: fade plus 22px rise over 0.7s, siblings staggered 70ms (capped at five). Hover transitions run 0.2–0.3s. `prefers-reduced-motion` and the `?still` mode (`no-motion` class) disable reveals, the hero rise and smooth scrolling.

## Do's and Don'ts

### Do:
- **Do** keep red (`#d02828`) as the single accent and action color; hover to `red-dark`.
- **Do** alternate white and `tint` sections, with charcoal reserved for the top strip and footer.
- **Do** set headings in Raleway 800 with lining numerals, body in Open Sans 400 at 16px/1.7.
- **Do** put icons in round `red-tint` badges using the 1.8-stroke line sprite; flip the badge to solid red on card hover.
- **Do** use 12px cards, 8px inputs and pill buttons; lift cards with the soft warm shadows and a 4px rise.
- **Do** show machines `contain`ed on white and jobs as real cropped photos.
- **Do** honor `prefers-reduced-motion` and `?still` for every new motion.

### Don't:
- **Don't** introduce a second accent color or use yellow as a fill or text color.
- **Don't** bring back the rejected aggregate-yard world: stencil display type, dark earth palette, bin/plate metaphors.
- **Don't** use hard offset shadows, black shadows or square corners on cards and buttons.
- **Don't** add small uppercase labels above section titles; the centered title with its red underline is the only heading ornament.
- **Don't** use icon fonts, emoji or filled glyph icons; extend the inline line sprite instead.
