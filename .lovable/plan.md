## Add Google Ads gtag to site

Insert the Google tag (gtag.js) snippet for `AW-18151206786` into `index.html` inside the `<head>`, placed after the existing meta tags and before `</head>`.

### Change
**`index.html`** — add before `</head>`:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-18151206786"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'AW-18151206786');
</script>
```

### Notes
- Once published, Google Ads should detect the tag within a few hours.
- This only loads the base tag (sitewide tracking + remarketing). Conversion events (purchases, etc.) require additional `gtag('event', 'conversion', ...)` calls — let me know if you want me to wire any specific event.