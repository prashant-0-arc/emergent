# Birthday Bouquet — Interactive Web Experience

## Original Problem Statement
> "A interactive website with a flower bouquet which can be interacted on click, it also has a blooming animation when clicked. The background should be pink themed. The bouquet should be an actual bouquet with tulips and lilies."

## User Choices
- Interaction: Individual flowers bloom one by one; each click zooms/blooms a flower and reveals a personalized message.
- Background: Floating petals.
- Theme: Blush pink + rose gold (elegant).
- Purpose: Birthday gift for someone special.

## Architecture
- Pure frontend React app (no backend involvement).
- Stack: React 19 + Tailwind + Framer Motion + lucide-react.
- Hand-crafted inline SVG bouquet (no AI image), 7 individually clickable flowers.

## Personas
- **The gift-giver** — wants a beautiful, intimate, hand-arranged feel to share with someone.
- **The recipient** — opens the link on their birthday and discovers messages one bloom at a time.

## Core Requirements (static)
1. Pink theme (blush + rose gold accents only — no purple, no gradient slop).
2. Bouquet contains both tulips AND lilies, clearly distinguishable.
3. Each flower is independently clickable; click triggers a bloom animation + zoom.
4. After bloom, a personalized birthday message is revealed.
5. Floating petals in the background continuously.
6. Header/copy positions the experience as a birthday gift.

## What's Implemented (2026-02)
- `BouquetPage.jsx` — page shell, header, progress counter, reset, all-discovered celebration, triggers `LoveYouReveal` after all 7 wishes are found AND the final message modal is closed.
- `Bouquet.jsx` — full SVG bouquet (7 main flowers, stems, leaves, wrapping cone, ribbon + bow, soft halo) + lush filler via `FillerFoliage`.
- `FillerFoliage.jsx` — non-interactive baby's breath clusters, rose buds, eucalyptus sprigs, fern leaves, berries (pointer-events disabled so they don't block real flower clicks).
- `Tulip.jsx`, `Lily.jsx` — hand-drawn SVG flower components with bloom states & two palettes each.
- `Petals.jsx` — 22 framer-motion driven petals continuously falling with random drift.
- `MessageReveal.jsx` — glassmorphism modal with X / Back-to-bouquet / backdrop close.
- `LoveYouReveal.jsx` — full-screen finale: 22 floating hearts radiating from center, 14 sparkles, big italic serif "I love you" with letter-by-letter blur-in animation, "Happiest birthday, my whole heart." subtitle, "Hold the moment" CTA.
- `data/flowers.js` — 7 unique birthday wish messages.
- Cormorant Garamond + Outfit fonts loaded via Google Fonts.
- Full keyboard accessibility (Enter / Space) on each flower.
- All 11 acceptance criteria verified by testing agent (frontend 100%).

## Backlog
### P1
- ESC key closes the message modal.
- ARIA `role="dialog"` + `aria-modal` on MessageReveal for screen-reader semantics.
- Visible `:focus-visible` outline on flowers for keyboard users.

### P2
- Shareable URL with custom name (`?for=Anna`).
- Optional ambient music toggle.
- Confetti / sparkle burst when all 7 wishes are discovered.
- "Save as keepsake" — render the bouquet to an image to share.

## Next Tasks
- Ship as-is for the wow moment. Iterate based on user feedback (e.g., custom message editor for the gift-giver, share link).
