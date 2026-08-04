# Remove Meta Pixel from index.html

Strip out everything that was pasted in from Meta, leaving the rest of the head/body untouched.

## What gets removed

1. The Meta Pixel `<script>` block in `<head>` (with its `<!-- Meta Pixel Code -->` / `<!-- End Meta Pixel Code -->` comments), including `fbq('init', '1376734214308619')` and the `PageView` track call.
2. The `<meta name="facebook-domain-verification" content="k9v1ti9ar8k2c5taur0n0ysmd9oaqh" />` tag in `<head>`.
3. The `<noscript>` tracking-pixel fallback `<img>` at the top of `<body>`, with its comment.

## What stays untouched

- Title, description, canonical, robots, Open Graph and Twitter tags
- Favicon / apple-touch-icon
- `#root` div and the main script tag

## Note

Removing the domain-verification tag means Meta will eventually mark jvvmadeitstash.com as unverified. If you ever plan to run Meta ads again, that tag is worth keeping — say the word and I'll leave it in.
