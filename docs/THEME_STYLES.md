# Theme & Styles Guide

## Overview

This document describes the design system, CSS architecture, and styling approach used in the DrayzoSensei website.

---

## Design Principles

1. **Cozy & Playful** - Warm colors, rounded edges, gentle animations
2. **Mobile-First** - Responsive layouts that work on all screen sizes
3. **Performance** - Optimized CSS with minimal reflows
4. **Accessibility** - Reduced motion support, semantic HTML, ARIA labels
5. **Consistency** - Reusable components, systematic spacing

---

## Color Palette

### Root Variables

```css
:root {
  --c1: #70012b;      /* Deep berry */
  --c2: #5d0124;      /* Dark berry */
  --c3: #4b011d;      /* Medium berry */
  --c4: #380116;      /* Light berry */
  --c5: #25000e;      /* Very light berry */
  --c6: #130007;      /* Near black */
  --c7: #000;         /* Pure black */
  --ink: #ffe4ec;     /* Primary text (pinkish white) */
  --ink-soft: #d9a3b6;/* Secondary text (muted pink) */
  --pink-deep: #ff7aa8;
  --lav-deep: #ffb3cc;
  --card: #25000ecc;  /* Card background (with opacity) */
  --line: var(--c3);  /* Border color */
  --shadow: 0 12px 30px -12px #000;
  --radius: 26px;     /* Default border radius */
}
```

### Color Usage

| Variable | Usage |
|----------|-------|
| `--c1` to `--c7` | Gradient background layers |
| `--pink-deep` | Primary pink (buttons, highlights) |
| `--lav-deep` | Accent light pink |
| `--ink` | Primary text color |
| `--ink-soft` | Secondary/label text |
| `--card` | Card backgrounds |
| `--line` | Borders |
| `--shadow` | Card and element shadows |

---

## Gradient Background

The site uses a multi-stop linear gradient for the background:

```css
background: linear-gradient(
  160deg,
  var(--c7) 0,           /* Pure black */
  var(--c6) 35%,         /* Near black */
  var(--c5) 70%,         /* Very light berry */
  var(--c4) 100%         /* Light berry */
);
```

**Visual Effect**: Dark at the top, gradually transitioning to berry tones at the bottom.

---

## Typography

### Font Stack

| Font | Weights | Fallbacks |
|------|---------|-----------|
| Fredoka | 400, 500, 600, 700 | System sans-serif |
| Pixelify Sans | 500, 700 | System sans-serif |
| Nunito | 400, 600, 700, 800 | System sans-serif |

### Usage Guide

| Element | Font | Weight | Size |
|---------|------|--------|------|
| Main headings | Fredoka | 700 | Clamp(28px, 4.4vw, 44px) |
| Hero title | Fredoka | 700 | Clamp(44px, 8vw, 86px) |
| Buttons | Fredoka | 600 | 16px |
| Body text | Nunito | 400/600 | 14px-17px |
| Labels/Captions | Nunito | 700 | 12px-14px |
| Marquee | Pixelify Sans | 400 | 20px |
| Eyebrows | Pixelify Sans | 500 | 14px |

### Font Loading

Fonts are preloaded for performance:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="dns-prefetch" href="https://fonts.gstatic.com" />
```

**CSS @font-face** loaded from Google Fonts:
```
 Fredoka:wght@400;500;600;700
 Pixelify+Sans:wght@500;700
 Nunito:wght@400;600;700;800
```

---

## Spacing System

### Global Spacing

| Size | Pixels | Usage |
|------|--------|-------|
| `4px` | 4 | Tight spacing (small icons) |
| `6px` | 6 | Tight (small badges) |
| `8px` | 8 | Small (tags, labels) |
| `10px` | 10 | Small-medium |
| `12px` | 12 | Small (cards, buttons) |
| `14px` | 14 | Default button padding |
| `16px` | 16 | Medium (gaps) |
| `18px` | 18 | Medium (cards) |
| `20px` | 20 | Grid gaps, card padding |
| `22px` | 22 | Medium-large |
| `24px` | 24 | Large (cards, sections) |
| `26px` | 26 | Extra large (card padding) |
| `28px` | 28 | Large (sections) |
| `30px` | 30 | Extra large (margins) |
| `34px` | 34 | Section spacing |
| `40px` | 40 | Hero spacing, large gaps |
| `56px` | 56 | CTA padding |
| `64px` | 64 | Hero top padding |
| `72px` | 72 | Section padding |

### Section Spacing

```css
section {
  padding: 72px 0;
}
```

### Card Spacing

```css
.card {
  padding: 24px;
}
.grid {
  gap: 20px;
}
```

---

## Border Radius System

| Size | Pixels | Usage |
|------|--------|-------|
| `10px` | 10 | Badges, small elements |
| `12px` | 12 | Image corners |
| `16px` | 16 | Badges, small cards |
| `18px` | 18 | Small containers |
| `22px` | 22 | Mobile menu |
| `26px` | 26 | Default cards |
| `32px` | 32 | Profile card |
| `40px` | 40 | CTA cards |
| `999px` | 999 | Fully rounded (buttons, pills) |

---

## Shadow System

### Card Shadow

```css
--shadow: 0 12px 30px -12px #000;
```

**Applied to**: All cards, navigation, lightbox

### Button Shadow

```css
box-shadow: 0 5px 0 var(--c7);  /* Default */
box-shadow: 0 8px 0 var(--c7);  /* Hover */
box-shadow: 0 2px 0 var(--c7);  /* Active */
```

---

## Component Styles

### Buttons

```css
.btn {
  padding: 13px 24px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 16px;
  box-shadow: 0 5px 0 var(--c7);
}

.btn.pink {
  background: var(--c1);
  border-color: var(--pink-deep);
  color: var(--ink);
}

.btn.white {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--c4);
}

.btn.sm {
  padding: 9px 18px;
  font-size: 14px;
  box-shadow: 0 3px 0 var(--c7);
}
```

### Cards

```css
.card {
  padding: 24px;
  border-radius: var(--radius);
  background: var(--card);
  border: 2px solid var(--line);
  box-shadow: var(--shadow);
}

.card:hover {
  transform: translateY(-6px) rotate(-0.6deg);
  border-color: var(--pink-deep);
  box-shadow: 0 18px 40px -14px var(--c1);
}
```

### Platform Cards

```css
.plat .badge {
  width: 50px;
  height: 50px;
  border-radius: 16px;
  font-size: 26px;
}

.plat .big {
  font-size: 42px;
}

.plat .sub {
  font-size: 14px;
}
```

### Profile Card

```css
.pcard {
  padding: 26px 22px;
  border-radius: 32px;
}

.avatar {
  width: 128px;
  height: 128px;
  padding: 5px;
}
```

---

## Animations

### Keyframe Animations

#### `beat` - Heart/Icon Pulse

```css
@keyframes beat {
  0%, to { transform: scale(1); }
  15% { transform: scale(1.25); }
  30% { transform: scale(1); }
  45% { transform: scale(1.15); }
}
```

**Used for**: Heart icon in logo, platform cards

---

#### `shine` - Gradient Text Slide

```css
@keyframes shine {
  to { background-position: 200% center; }
}
```

**Used for**: Hero title gradient text

---

#### `wave` - Hand Wave

```css
@keyframes wave {
  0%, 60%, 100% { transform: rotate(0); }
  10%, 30% { transform: rotate(16deg); }
  20%, 40% { transform: rotate(-8deg); }
}
```

**Used for**: Wave emoji in hero

---

#### `spin` - Circular Rotation

```css
@keyframes spin {
  to { transform: rotate(1turn); }
}
```

**Used for**: Avatar ring and image

---

#### `bob` - Gentle Up/Down

```css
@keyframes bob {
  0%, 100% { transform: translateY(0) rotate(-1deg); }
  50% { transform: translateY(-8px) rotate(3deg); }
}
```

**Used for**: Stickers, profile card, emojis

---

#### `scroll` - Marquee Movement

```css
@keyframes scroll {
  to { transform: translateX(-50%); }
}
```

**Used for**: Marquee text

---

#### `pop-in` - Entry Animation

```css
@keyframes pop-in {
  from { transform: scale(0) rotate(-10deg); opacity: 0; }
}
```

**Used for**: Tags, buttons, elements

---

#### `jelly` - Squash/Stretch

```css
@keyframes jelly {
  30% { transform: scale(1.25, 0.75); }
  50% { transform: scale(0.85, 1.15); }
  70% { transform: scale(1.1, 0.9); }
}
```

**Used for**: Icon on card hover

---

#### `stripes` - Striped Background

```css
@keyframes stripes {
  to { background-position: 28px 0; }
}
```

**Used for**: Progress bar fills

---

#### `fade` - Lightbox Fade In

```css
@keyframes fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

**Used for**: Lightbox appearance

---

#### `sparkfade` - Sparkle Fade

```css
@keyframes sparkfade {
  to {
    transform: translate(var(--dx), var(--dy)) scale(0.2) rotate(120deg);
    opacity: 0;
  }
}
```

**Used for**: Mouse trail sparks

---

#### `burst` - Explosion

```css
@keyframes burst {
  to { transform: translate(var(--dx), var(--dy)) scale(0.4); opacity: 0; }
}
```

**Used for**: Click explosion effects

---

### Animation Utilities

| Class | Effect |
|-------|--------|
| `.rv` | Reveal on scroll (fade up) |
| `.rv.in` | Active reveal state |
| `.hearty` | Heart element styling |

---

## Layout Grids

### Grid System

```css
.grid {
  display: grid;
  gap: 20px;
}

.g4 { grid-template-columns: repeat(4, 1fr); }
.g3 { grid-template-columns: repeat(3, 1fr); }
.g2 { grid-template-columns: repeat(2, 1fr); }
```

### Grid Breakpoints

| Screen Width | Grid Change |
|--------------|-------------|
| ≤ 900px | `.g4` → 2 columns, `.g2/.g3` → 1 column |
| ≤ 420px | `.g4` → 1 column |

---

## Bar Charts

### Progress Bar Structure

```html
<div class="bar">
  <div class="lbl">
    <span>Platform name</span>
    <span id="bar-text">Value</span>
  </div>
  <div class="track">
    <div class="fill" style="width: 50%"></div>
  </div>
</div>
```

### Bar Styling

```css
.bar .track {
  height: 18px;
  background: var(--c3);
  border-radius: 999px;
}

.bar .track .fill {
  border-radius: 999px;
  transition: width 1.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.bar .track .fill::after {
  background: repeating-linear-gradient(
    -45deg, var(--c1) 0 10px, #a3134a 10px 20px
  );
  background-size: 28px 28px;
  animation: stripes 1s linear infinite;
}

.bar.lav .fill::after {
  background: repeating-linear-gradient(
    -45deg, var(--c3) 0 10px, var(--c2) 10px 20px
  );
}
```

---

## Donut Charts

### Structure

```html
<div class="donut" style="--p: 98%">
  <b>97.7%</b>
</div>
```

### Styling

```css
.donut {
  width: 190px;
  height: 190px;
  border-radius: 50%;
  background: conic-gradient(
    var(--pink-deep),
    var(--c1) var(--p, 0),
    var(--c6) var(--p, 0) 100%
  );
}

.donut::before {
  width: 145px;
  background: var(--c5);
  content: "";
}

.donut b {
  color: var(--pink-deep);
  font-size: 44px;
}
```

---

## Navigation

### Sticky Navigation

```css
nav {
  position: sticky;
  top: 12px;
  z-index: 50;
}

.nav-in {
  padding: 8px 8px 8px 20px;
  border-radius: 999px;
  backdrop-filter: blur(14px);
}
```

### Mobile Menu

```css
@media (max-width: 820px) {
  .menu-toggle { display: inline-flex; }
  .links, .links.open {
    position: absolute;
    top: calc(100% + 10px);
  }
}
```

---

## Accessibility

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  * {
    scroll-behavior: auto !important;
    animation: none !important;
    transition: none !important;
  }
  .rv { opacity: 1; transform: none; }
}
```

### Focus States

```css
:focus-visible {
  outline: 3px solid var(--lav-deep);
  outline-offset: 4px;
}
```

### Skip Link

```css
.skip-link {
  position: fixed;
  top: 12px;
  left: 12px;
  transform: translateY(calc(-100% - 16px));
}

.skip-link:focus {
  transform: translateY(0);
}
```

---

## Responsive Breakpoints

| Breakpoint | Size | Changes |
|------------|------|---------|
| `860px` | Tablet | Hero: 1 column layout |
| `900px` | Tablet | Grid: 2 columns for .g4 |
| `820px` | Tablet | Navigation: Mobile menu |
| `600px` | Mobile | Nav actions: smaller gaps |
| `420px` | Mobile | Grid: 1 column for .g4 |

---

## Image Sizing

### Responsive Images

```html
<source
  srcset="/assets/proof/ig-views.webp"
  type="image/webp"
  sizes="(max-width: 600px) 100vw, 50vw"
/>
```

**Sizing Strategy**:
- Mobile (≤600px): 100% viewport width
- Desktop (>600px): 50% viewport width

---

## Performance Tips

### Hardware Acceleration

```css
/* Use transform for animations */
transform: translateY(-8px);

/* Avoid layout thrashing */
contain: layout paint;

/* Optimize opacity changes */
will-change: transform;
```

### Critical CSS

- First 14KB of CSS loaded in `<style>` tags
- Remaining CSS loaded via `<link rel="stylesheet">`

---

## Customizing Colors

### To Change Theme Colors

1. Edit `:root` variables in `css/styles.css`
2. Update gradients that reference colors
3. Test all components (cards, buttons, charts)

### Example: Change Pink to Blue

```css
:root {
  --c1: #001a4d;
  --pink-deep: #4da6ff;
  --lav-deep: #b3d9ff;
}
```

---

**Note**: Always test changes across different screen sizes and devices.