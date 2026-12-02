# DrayzoSensei Project Documentation

## Overview

DrayzoSensei is a personal gaming creator website built with vanilla HTML, CSS, and JavaScript. The site serves as a digital business card and portfolio for a gaming content creator from Karachi, Pakistan.

**Live Site**: https://drayzosensei.vercel.app/

**Theme**: Dark berry/pink color palette with rounded cards, playful animations, and a cozy gaming aesthetic.

---

## Project Structure

```
DrayzoSensei/
├── index.html              # Main HTML structure with all sections
├── css/
│   └── styles.css          # All styling (variables, layouts, animations)
├── js/
│   ├── script.js           # Site functionality (menu, marquee, animations)
│   └── update-stats.js     # Auto-formats and calculates stats from JSON
├── config/
│   └── stats.json          # All social media and audience statistics
├── assets/
│   ├── favicon/            # Favicon files and web manifest
│   ├── imgs/               # Logo and OG image
│   └── proof/              # Analytics screenshots
├── docs/                   # This documentation
├── robots.txt              # SEO robots directive
└── sitemap.xml             # Sitemap for search engines
```

---

## Key Features

### 1. Social Stats Dashboard
- Real-time update from `config/stats.json`
- Auto-formats numbers (95004 → 95k)
- Calculates non-followers from percentage
- Updates stats in multiple locations on the page

### 2. Platform Cards
- YouTube, Instagram, and Discord cards with platform-specific stats
- Hover effects and smooth transitions
- Automatic data population from JSON config

### 3. Audience Analytics
- Age range distribution (13-17, 18-24, 25-34, 35-44, 45+)
- Top countries visualization (Pakistan, India, Bangladesh, USA, Brazil)
- Non-followers percentage display
- Interactive donut charts and bar graphs

### 4. Content Preview
- Lightbox for enlarged analytics screenshots
- Zoom-in/zoom-out functionality
- Keyboard accessible navigation
- Click-outside-to-close behavior

### 5. Animations & Interactions
- Decorative background particles (canvas-based)
- Floating blobs and clouds
- Marquee scroll for creator branding
- Scroll reveal animations on page load
- Sparkle effects on mouse movement
- Burst effects on click
- Reduced motion support for accessibility

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 with semantic elements |
| Styling | CSS with custom properties (CSS variables) |
| Layout | CSS Grid and Flexbox |
| Animations | CSS animations and keyframes |
| Interactivity | Vanilla JavaScript (ES2019+) |
| Canvas | HTML5 Canvas API for particle effects |
| Fonts | Fredoka, Pixelify Sans, Nunito (Google Fonts) |
| Images | WebP format for optimal performance |

---

## Design System

### Color Palette
- **Background Gradient**: Black → #130007 → #25000e → #380116 → #4b011d → #5d0124 → #70012b
- **Primary Pink**: #70012b to #ff7aa8 gradient
- **Accent Light Pink**: #ffb3cc
- **Ink (Text)**: #ffe4ec (primary), #d9a3b6 (soft)

### Typography
| Font | Weights | Usage |
|------|---------|-------|
| Fredoka | 400, 500, 600, 700 | Headings, buttons, display text |
| Pixelify Sans | 500, 700 | Marquee, eybrows, captions |
| Nunito | 400, 600, 700, 800 | Body text, paragraphs |

### Spacing System
- Section padding: 72px vertical
- Card padding: 24px
- Gap sizes: 8px, 12px, 14px, 18px, 20px, 22px, 26px, 28px, 30px, 34px, 40px

### Border Radius
- Cards: 26px
- Buttons/links: 999px (fully rounded)
- Small elements: 16-22px

---

## Architecture Notes

### CSS Architecture
- **CSS Variables** for theming (all colors in `:root`)
- **Mobile-first** responsive design with media queries at 860px, 900px, 820px, 600px, 420px
- **Component-based** styling with reusable `.card`, `.grid` patterns
- **Animation prefixes** for performance (`will-change`, `contain`)
- **Reduced motion support** via `prefers-reduced-motion` media query

### JavaScript Architecture
- **IIFE pattern** to avoid global scope pollution
- **IntersectionObserver** for scroll animations (performance optimized)
- **RequestAnimationFrame** for smooth particle animations
- **Event delegation** for proof gallery and menu
- **Lazy loading** for images and canvas rendering
- **State management** via DOM properties (visible flags, animation frames)

### SEO & Performance
- Semantic HTML5 structure
- Proper heading hierarchy
- ARIA labels and roles for accessibility
- Open Graph and Twitter Card meta tags
- Schema.org JSON-LD for Person and WebSite types
- Responsive images with `srcset`
- Lazy loading for below-fold images
- Preconnect hints for fonts
- Critical CSS in `<head>`, deferred scripts

---

## Browser Support

- **Modern browsers** (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- **Graceful degradation** for older browsers (CSS variables fallback, basic layout)

---

## License & Rights

This project is **proprietary**. No permission or license is granted to copy, reuse, run, modify, adapt, distribute, publish, or create derivative works from the source code, design, layout, text, graphics, or other materials.

All rights reserved by the copyright holder.

---

## Quick Links

- **README.md**: High-level project overview
- **UPDATE_STATS_QUICK_GUIDE.md**: Quick stats update reference
- **STATS_INSTRUCTIONS.md**: Detailed stats configuration guide
- **config/stats.json**: Current site statistics

---

**Made with ♡ in Karachi, Pakistan**