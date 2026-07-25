## Mobile-only density pass (desktop untouched)

Scope: shrink mobile spacing/typography and rearrange the Beats page so the whole catalog is visible faster on a phone. All changes use `md:` breakpoints so desktop stays exactly as-is.

### 1. `src/pages/Beats.tsx` — move trust cards to the bottom
- Remove the "CLEAN LICENSE, EVERY TIME" trust-signals section from its current spot (right under the page header).
- Re-insert it just above the `Footer`, replacing/merging with the small "Every beat ships with a clean license" reassurance strip so the bottom becomes: catalog → license cards → footer.
- Tighten mobile paddings on the header section (`pt-32 pb-16` → `pt-24 pb-8 md:pt-40 md:pb-20`) and mobile card padding (`p-8` → `p-5 md:p-8`) so the trust block feels compact on phone.

### 2. `src/components/ProductCard.tsx` — smaller cards on mobile
- Reduce inner padding: `p-5` → `p-3 md:p-5`, spacing `space-y-3` → `space-y-2 md:space-y-3`.
- Title: `text-xl` → `text-base md:text-xl`.
- Price: `text-2xl` → `text-lg md:text-2xl`; labels stay tiny.
- Buy button: `h-12 w-12` → `h-9 w-9 md:h-12 md:w-12`, icon `w-5 h-5` → `w-4 h-4`.
- Description: hide on mobile (`hidden md:block`) so cards get shorter — keeps title + price + add button visible at a glance.
- Top badges keep size (already tiny).

### 3. `src/components/ProductGrid.tsx` and `src/pages/Beats.tsx` grids — 2-up on mobile with tighter gap
- Grid: `grid-cols-1 sm:grid-cols-2 …` → `grid-cols-2 sm:grid-cols-2 …` and `gap-5` → `gap-3 md:gap-5` so two products fit per row on phone.
- Section vertical padding: `py-24 md:py-32` (kits) and `py-20 md:py-28` (beats catalog) → `py-12 md:py-32` / `py-10 md:py-28`.
- Header block bottom margin `mb-16` → `mb-8 md:mb-16`.

### 4. `src/components/Hero.tsx` — tighter mobile hero (small trim only, no layout change)
- Reduce top/bottom padding on mobile so users hit the kits grid sooner. Only mobile classes touched; desktop grid and featured card unchanged.

### Notes
- No copy changes, no desktop class removed — every edit adds a mobile-scoped class before the existing `md:` class or adds `hidden md:block`.
- No business logic, no Shopify, no routing changes.
