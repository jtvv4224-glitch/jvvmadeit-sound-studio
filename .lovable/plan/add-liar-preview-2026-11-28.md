# Add LIAR preview

Add the uploaded `liar_tagged_v3_preview.mp3` as the preview on **OSAMASON NOCTURAL TYPE BEAT: LIAR (147bpm D#Minor)** (`osamason-noctural-type-beat-liar`).

## Steps
- Upload the file with lovable-assets to `src/assets/liar.mp3.asset.json`.
- Import it in `src/pages/ProductDetail.tsx` and add one player block after the drums example block, matching "liar" in handle/title, labeled "PREVIEW - TAGGED".
- Leave all other blocks unchanged. Check that no other product matches "liar", and that the LIAR page shows only its own player. The STAR block matches "star", which is not in the LIAR name, so the two won't overlap.
