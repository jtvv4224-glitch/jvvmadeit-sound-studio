# Remove Meta Pixel from index.html

Strip out everything that was pasted in from Meta, leaving the rest of the head/body untouched.

## What gets removed

1. The Meta Pixel `<script>` block in `<head>` (with its `<!-- Meta Pixel Code -->` / `<!-- End Meta Pixel Code -->` comments), including `fbq('init', '1376734214308619')` and the `PageView` track call.
2. The `<noscript>` tracking-pixel fallback `<img>` at the top of `<body>`, with its comment.

## What stays untouched

- The `<meta name="facebook-domain-verification" content="k9v1ti9ar8k2c5taur0n0ysmd9oaqh" />` tag — kept as-is
- Title, description, canonical, robots, Open Graph and Twitter tags
- Favicon / apple-touch-icon
- `#root` div and the main script tag

