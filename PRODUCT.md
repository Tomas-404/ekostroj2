# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, no framework, no build step. The contact form posts to `kontakt.php` (PHP mail on the host). Deployed to ordinary shared hosting at www.ekostroj.sk (Apache, `.htaccess`).

## Users

Two audiences, served equally:

- **Private customers** from Záhorie building or renovating a house: they need a foundation dug, a container placed, gravel delivered, an old building demolished, a septic tank set. They want to know quickly "can these people do it, roughly what does it cost, how do I reach them".
- **Companies and municipalities** looking for a reliable subcontractor for machinery, haulage, and containers. They check the fleet, capacities, and price list, then ask for cooperation.

Both mostly arrive on a phone; the decisive action is a phone call or an enquiry form.

## Product Purpose

The website of EKOSTROJ s.r.o., a family-scale earthworks, haulage and construction contractor from Kuchyňa (Záhorie, western Slovakia), in business since 2000. The site turns a visitor into a phone call or an enquiry by showing what the company does, with what machines, for roughly what price, and proving it with real photos of real jobs.

## Positioning

One contact does the whole chain with its own machines and people: dig, haul away, deliver material, build, without a chain of subcontractors. A published price list per machine and per km, plus an online estimate calculator, is something most local competitors do not offer.

## Operating Context

- Services: earthworks and excavation (foundations, utility trenches, pits, terrain levelling, topsoil stripping); haulage and delivery of sand, gravel, aggregate, pallets (trucks with crane, up to 22 t); container rental 4–30 m³; demolition (hydraulic hammer, rubble removal); concreting and foundations (850 l mixing bucket on the machine); septic tanks and wells; interlocking paving; winter maintenance (snow clearing).
- Fleet (16 items): JCB 4CX, Takeuchi TB 125, UNC 060, JCB Robot 190, Hanomag, JCB VMT260 roller, Desta forklift; trucks Mercedes Actros 10×6 (22 t), Volvo FE with crane (11 t), MAN 6×4 (12 t), Iveco with crane (4 t), container trailer; tools: mixing bucket 850 l, hydraulic auger, breaker hammer, Bearcat chipper, Ammann AVH 3520 plate, Ammann ACR60 rammer, Hilti DSH 900 saw, Hilti PR 30 laser.
- Price list (excl. VAT) and calculator logic exist in the incumbent site (`c:\Ekostroj web\index.html`, `js/main.js`).
- Process: enquiry → estimate (larger jobs after site visit) → execution on agreed date → handover.

## Capabilities and Constraints

- Static site, must load fast on mobile in rural coverage.
- Contact form via `kontakt.php` with honeypot and GDPR consent; privacy page `ochrana-osobnych-udajov.html`; 404 page.
- Google Maps loaded only on click (consent).
- Prices are indicative and excl. VAT 23 %.
- Slovak language only.

## Brand Commitments

- Name: EKOSTROJ s.r.o. Logo: red field with a yellow excavator outline (`c:\Ekostroj web\img\orig\logo.png`, SVG favicon); brand red is the accent.
- Style reference made binding by the user (2026-12-12): a clean, bright, conventional contractor site similar to https://hdelektroplus.sk/ (light sections, photo hero with overlapping why-us box and icon cards, icon service grid). A conceptual "aggregate yard" direction was tried and rejected.
- Voice: plain, direct, trustworthy, local. Short sentences. No hype.

## Evidence on Hand

- Real job photos: `c:\Ekostroj web\img\foto\` (optimized), originals in `img\orig\gal\` by category (zemne, dovoz_preprava, betonovanie, buracie_likvidacia, kontajnery, studne, zaklady, zamkova, zumpy, zim_udrzba, kladivo).
- Hero photo (since 2026-12-15, client's choice): row of red and coloured roll-off containers, supplied by the client, served as `img/foto/hero-kontajnery-1200.jpg` / `hero-kontajnery-1849.jpg`. og:image and JSON-LD image still use the company's own `img/foto/hero.jpg`.
- Machine photos: `img\stroje\` (small) and `img\orig\card_*.jpg`.
- Contacts: +421 907 777 775 (Martin Kumpan), info@ekostroj.sk, Kuchyňa 231, 900 52 Kuchyňa. IČO 47 670 479, IČ DPH SK2024035640. Founded 2000.
- **No testimonials exist.** The incumbent ones are placeholders; do not show testimonials, client logos, project counts, or ratings that were not supplied.

## Product Principles

1. The phone number is never more than a thumb away.
2. Show the machine and the finished job, not adjectives.
3. Prices in the open: indicative numbers beat "call for a quote".
4. One contact, the whole job: every section reinforces that the company does it all in-house.
