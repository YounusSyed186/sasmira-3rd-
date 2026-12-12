# SASMIRA — THE WOVEN EDITORIAL

## Institutional Identity
- **Name**: The Synthetic & Art Silk Mills' Research Association (SASMIRA)
- **Established**: 1950 (Worli, Mumbai, Maharashtra 400030)
- **Primary Identity**: Scientific textile research, NABL-accredited testing (ISO/IEC 17025–2017), technological innovation, and industry-focused education.
- **Narrative Hierarchy**: Scientific Research -> Technological Innovation -> Industrial Transformation -> Education -> Societal Impact.

## Creative Direction & Palette
- **Concept**: *The Woven Editorial* — contemporary physical scientific publication brought to life with tactile paper textures, woven textile swatches, authentic documentary photography, and organic torn-paper boundaries.
- **Colour Palette**:
  - Charcoal: `#272823` / `#20211D`
  - Ivory Paper: `#F0EBDD` / `#F7F2E7`
  - Forest Green: `#193B35` / `#102B26`
  - Muted Brass: `#92713D` / `#C4A36A`
  - Sage: `#A5AD90`
  - Earth Brown: `#52463A`
- **Typography**: `Instrument Serif` (regular & italic) for monumental editorial headings, `Manrope` for UI and body copy, `Caveat` exclusively for the small Research Focus note.

## Asset Authenticity Rules
- Documentary photographs (hero knitting machine, Worli campus building, laboratory researchers, 75-year Amrit Mahotsav emblem, leadership portraits, agrotextile demonstration centre, partner logos, and education showcase) are sourced directly from official SASMIRA domains (`sasmira.org`, `sics.edu.in`).
- Decorative textures, paper surfaces, botanical cutouts, and conceptual fibre microstructure assets are stored in `public/assets/sasmira/` and catalogued in `src/lib/assets/assetManifest.ts`.
- Never replace authentic portraits, buildings, or equipment with generated substitutes.

## Torn-Paper & Motion Architecture
- **Torn-Paper System**: `src/components/visual/TornPaperDivider.tsx` provides 7 distinct asymmetric SVG profiles (`a`–`g`) with matching surface colours, paper grain overlays, and soft physical contact shadows.
- **Motion System**: GSAP + ScrollTrigger (`MotionProvider`, `RevealText`, `ParallaxLayer`) with `prefers-reduced-motion` support and damped desktop-only pointer parallax in the Hero.
- **Sections**:
  1. `HeroSection` (`src/components/sections/hero/`)
  2. `InstitutionSection` (`src/components/sections/institution/`)
  3. `ResearchSpotlight` (`src/components/sections/research/`)
  4. `TestingSection` (`src/components/sections/testing/`)
  5. `HeritageSection` (`src/components/sections/heritage/`)
  6. `LeadershipSection` (`src/components/sections/leadership/`)
  7. `EducationSection` (`src/components/sections/education/`)
  8. `ImpactSection` (`src/components/sections/impact/`)
  9. `CollaborationSection` (`src/components/sections/collaboration/`)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
