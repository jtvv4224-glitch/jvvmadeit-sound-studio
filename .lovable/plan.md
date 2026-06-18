Add an audio player to the COSMOS DRUM KIT product page (`/product/cosmos-drum-kit`) that plays the uploaded `neon.mp3` demo, labeled "NEON - MADE WITH THIS KIT".

**Plan:**
1. **Asset upload** — Upload `neon.mp3` via `lovable-assets` to create a CDN asset pointer at `src/assets/neon.mp3.asset.json`.
2. **Component** — Import the neon asset and add a styled `<audio>` element (with custom play/pause controls matching the site's dark minimal aesthetic) directly into `src/pages/ProductDetail.tsx`.
3. **Conditional placement** — Render the audio player only when the current product title or handle matches the COSMOS DRUM KIT, positioned between the product description and the Add to Cart button.

This keeps the change scoped to a single product page with no new routes or backend changes.