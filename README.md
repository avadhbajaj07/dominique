# Dominique Vellutini — Homepage

Handmade scrapbook-inspired homepage for **Dominique Vellutini** (`https://dominiquevellutini.com/`), built with Next.js App Router, TypeScript, and modular CSS.

## Quick Start

1. Install dependencies (Node.js 20+ / 22 recommended):
   ```bash
   npm install
   ```
2. Configure environment variables for verified external links (optional during local preview):
   ```bash
   cp .env.example .env.local
   ```
   Populate `NEXT_PUBLIC_CONTACT_URL`, `NEXT_PUBLIC_COACHING_URL`, `NEXT_PUBLIC_ABOUT_URL`, `NEXT_PUBLIC_FRENCH_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, and any verified social URLs before production deployment. Unset destinations gracefully fall back to `#contact` or display pre-launch verification notes without inventing external URLs.
3. Run development server:
   ```bash
   npm run dev
   ```
4. Verify TypeScript and production build:
   ```bash
   npm run typecheck && npm run build
   ```

## Asset Inventory

All supplied PNG/WebP assets have been optimized and organized under `public/`:

### Photography & Collages (`public/images/`)
- `hero-desktop.webp` (1672×941) — Desktop hero scene (`Dreamy Pink Work-From-Home Collage.png`)
- `hero-mobile.webp` (1086×1448) — Mobile hero scene (`Feminine Pink Laptop Hero Scene.png`)
- `coaching-collage.webp` (1200×1003 RGBA) — 1:1 coaching garden collage (`Lavender Floral Scrapbook Portrait.png`)
- `parents-collage.webp` (1150×1144 RGBA) — Parents discussion collage (extracted from supplied `parents.webp`)
- `about-portrait.webp` (1100×1096 RGBA) — Solo terrace portrait (`Elegant Floral-Framed Terrace Workspace.png`)
- `story-table-collage.webp` (1100×683 RGBA) — Transparent table conversation collage (`Women Sharing Stories Paper Collage.png`, preserved in organized library)

### Scrapbook Stickers & Decorations (`public/decorations/`)
- `sticker-decisions.webp`, `sticker-dreams.webp`, `sticker-beliefs.webp` — Adulting challenge stickers (`-1` to `-3`)
- `sticker-skills.webp`, `sticker-energy.webp`, `sticker-reframes.webp` — Coaching benefit stickers (`-4` to `-6`)
- `latte-heart.webp` — Watercolour plum latte with heart foam
- `eiffel-tower.webp`, `french-flag.webp`, `lavender-bouquet.webp` — French tutoring visual composition
- `airplane-loop.webp`, `heart-outline.webp`, `yellow-swoosh.webp` — Hand-drawn scrapbook accents
- `strip-pink.webp`, `strip-blue.webp`, `strip-lavender.webp`, `strip-yellow.webp` — Torn watercolour paper strips for banners & testimonial labels
- `paper-grain.svg` — Cotton paper texture overlay

Original raw source PNGs and prototype archive remain preserved on the `main` git branch.
