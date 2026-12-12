# 8ist Hub – requested updates

## Custom fonts
The site exposes two font variables in `src/index.css`:

```css
:root {
  --site-font: 'Inter';
  --site-display-font: 'Space Grotesk';
}
```

To use another Google Font:
1. Open `index.html` and replace/update the Google Fonts `<link>` in the `<head>` with the font link supplied by Google Fonts.
2. Change `--site-font` and/or `--site-display-font` in `src/index.css` to the exact family name.
3. For a locally hosted font, place the `.woff2` file in `src/assets/fonts/` and declare it with `@font-face` in `src/index.css`; then set the variables to that family name.

Example:
```css
@font-face {
  font-family: 'MyBrandFont';
  src: url('/src/assets/fonts/my-brand-font.woff2') format('woff2');
  font-display: swap;
}

:root {
  --site-font: 'MyBrandFont';
  --site-display-font: 'MyBrandFont';
}
```

## Scroll and navigation
- Lenis provides smooth wheel and anchor scrolling. It is disabled when the operating system requests reduced motion.
- The navbar hides while scrolling down and reappears while scrolling up. After scrolling, it uses a translucent dark background with strong backdrop blur.

## Replaced sections
- `src/sections/home/ServicesOverview.jsx` uses the supplied Services showcase and its data in `src/data/servicesShowcase.js`.
- `src/sections/home/Testimonials.jsx` uses the supplied animated review marquee and stylesheet.
- `src/pages/Contact.jsx` uses the supplied cursor-glow text component in `src/components/common/`.
- `ProcessSteps` and `FeaturedWork` are commented out on the home page.

## Install and run
```bash
npm install
npm run dev
```
