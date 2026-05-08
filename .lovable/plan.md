## Set JV logo as favicon

Replace the default Lovable favicon with the uploaded glowing "JV" logo so it shows in browser tabs and bookmarks.

### Steps
1. Copy the uploaded image to `public/favicon.png`.
2. Delete the existing `public/favicon.ico` (browsers auto-request `/favicon.ico` and it would override the new one).
3. Update `index.html` to reference the new favicon:
   ```html
   <link rel="icon" href="/favicon.png" type="image/png">
   ```
4. Also update the apple-touch-icon and og:image references if they currently point at the old favicon, so the JV mark is used consistently across tab, iOS home screen, and link previews.

### Notes
- The image is 500x500, square, with a black background — works well at small tab sizes since the bright "JV" reads clearly even at 16x16.
- No code or design changes elsewhere on the site.
- After publish, you may need to hard-refresh (Cmd/Ctrl+Shift+R) to see the new favicon since browsers cache it aggressively.
