## Update navigation and add a Beats page

### Navbar changes (`src/components/Navbar.tsx`)
- Remove the "About" and "Contact" links.
- Keep "Kits" — change to a `Link` to `/#kits` so it works from any page.
- Add a new "Beats" link routing to `/beats`.

### New route (`src/App.tsx`)
- Register `<Route path="/beats" element={<Beats />} />` above the catch-all.

### New page (`src/pages/Beats.tsx`)
- Standalone page (not a section on the home page) with `Navbar`, page header, beats grid, and `Footer`.
- Fetch Shopify products tagged/typed as beats and render them with the existing `ProductCard`. Query: `STOREFRONT_QUERY` with `query: "product_type:Beat OR tag:beat"` (so the user can mark beats in Shopify by product type or tag — no backend changes needed).
- Empty state mirrors `ProductGrid`'s styling: prompts user to add beats in Shopify.
- Uses the same dark/grain visual treatment as the home Kits section for consistency.

### Notes
- No business logic changes; checkout/cart flow is unchanged (beats become normal Shopify products purchasable via the existing cart).
- "Kits" anchor still scrolls to the kits section on `/`.