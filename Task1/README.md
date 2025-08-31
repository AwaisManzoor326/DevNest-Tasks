
# Static Website Mastery — DevNest

**Tech:** HTML5, CSS3, Vanilla JS  
**Pages:** Home, About, Services, Portfolio, Blog, Contact (6 pages)

## Features
- Semantic HTML with landmarks (header, nav, main, section, footer)
- CSS Grid & Flexbox responsive layouts
- CSS animations (`floatIn`) and transitions
- Interactive JS: mobile menu w/ ARIA, form validation, gallery lightbox (keyboard support)
- Accessibility: skip link, labels, visible focus, alt text, ARIA roles
- SEO: meta tags, OpenGraph, Twitter, JSON-LD (Organization, WebSite, Breadcrumb), sitemap & robots
- Performance: no heavy fonts, defer JS, lazy images, small SVG placeholders

## How to run
Open `index.html` in a browser, or serve locally:
- Python: `python3 -m http.server 8080`
- Node: `npx serve .`

## Lighthouse 90+ tips
- Keep images small (use modern formats or SVG)
- Avoid render-blocking JS (we use `defer`)
- Set explicit `width`/`height` on images to avoid layout shift
- Use system fonts (already done)
- Ensure sufficient color contrast (checked)
- Use `rel=preload` or `fetchpriority` for hero image if needed

## W3C Validation
- HTML5 doctype added
- `lang`, `meta charset`, `viewport` present
- Labels bound to inputs via `for`/`id`
- `aria-` attributes used appropriately
- Validate at https://validator.w3.org/ (expect 0 errors)

