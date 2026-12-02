# Customization Guide

## Overview

This guide shows you how to customize the DrayzoSensei website for your own use. Changes can be made to colors, content, layout, and functionality without breaking the core system.

---

## Before You Start

### Backup First

Always create a backup before making changes:

```bash
# Clone to a backup folder
cp -r DrayzoSensei DrayzoSensei-backup

# Or use git (recommended)
git add .
git commit -m "Backup before customization"
git tag backup-before-customization
```

---

## Customization Categories

| Category | Difficulty | Files to Edit |
|----------|------------|---------------|
| Colors | Easy | `css/styles.css` |
| Content | Easy | `index.html`, `README.md` |
| Stats | Easy | `config/stats.json` |
| Layout | Medium | `css/styles.css`, `index.html` |
| Functionality | Hard | `js/script.js`, `js/update-stats.js` |

---

## 1. Change Colors

### Quick Color Swap

Edit the `:root` variables in `css/styles.css`:

```css
:root {
  --c1: #70012b;      /* Deep berry */
  --c2: #5d0124;      /* Dark berry */
  --c3: #4b011d;      /* Medium berry */
  --c4: #380116;      /* Light berry */
  --c5: #25000e;      /* Very light berry */
  --c6: #130007;      /* Near black */
  --c7: #000;         /* Pure black */
  --ink: #ffe4ec;     /* Primary text */
  --ink-soft: #d9a3b6;/* Secondary text */
  --pink-deep: #ff7aa8;
  --lav-deep: #ffb3cc;
  --card: #25000ecc;
  --line: var(--c3);
  --shadow: 0 12px 30px -12px #000;
  --radius: 26px;
}
```

### Example: Change to Blue Theme

```css
:root {
  --c1: #001a4d;      /* Deep blue */
  --c2: #00133d;      /* Dark blue */
  --c3: #000d2e;      /* Medium blue */
  --c4: #00071f;      /* Light blue */
  --c5: #000310;      /* Very light blue */
  --c6: #000000;      /* Black */
  --c7: #000;         /* Pure black */
  --ink: #e6f2ff;     /* Light blue-white */
  --ink-soft: #99b3cc;/* Muted blue */
  --pink-deep: #4da6ff; /* Blue accent */
  --lav-deep: #b3d9ff;/* Light blue accent */
  --card: #000310cc;
  --line: var(--c3);
}
```

### Example: Change to Dark Green Theme

```css
:root {
  --c1: #0a2a18;      /* Deep green */
  --c2: #071f11;      /* Dark green */
  --c3: #05150b;      /* Medium green */
  --c4: #030c06;      /* Light green */
  --c5: #010502;      /* Very light green */
  --c6: #000000;
  --c7: #000;
  --ink: #d4e8d7;     /* Light green-white */
  --ink-soft: #8ba892;/* Muted green */
  --pink-deep: #5cb85c; /* Green accent */
  --lav-deep: #a8d5a8;/* Light green accent */
  --card: #010502cc;
  --line: var(--c3);
}
```

### What Changes

| Element | Affected By |
|---------|-------------|
| Background | `--c1` to `--c7` |
| Text | `--ink`, `--ink-soft` |
| Primary buttons | `--pink-deep` |
| Accents | `--lav-deep` |
| Cards | `--card`, `--line` |

---

## 2. Change Content

### Hero Section

Edit in `index.html`:

```html
<header class="wrap hero" id="hero">
  <div>
    <span class="eyebrow">
      ୨୧ content creator <span class="currentYear"></span> ୨୧
    </span>
    <h1>
      hi, i'm
      <span class="name"> Drayzo </span>
      <span class="wave"> 👋 </span>
    </h1>
    <div class="bio-tags">
      <span class="tag"> ♡ 16 </span>
      <span class="tag"> 📍 Karachi </span>
      <span class="tag"> 🎮 Gamer Boy </span>
      <span class="tag"> 🎥 I Stream Sometimes </span>
    </div>
    <p class="lead">
      A gamer who loves creating, exploring, and yapping a little too
      much. I turn my passion for gaming into
      <b> fun content, creative moments, and connections </b>
      across YouTube, Instagram and Discord.
    </p>
    <!-- CTA buttons -->
  </div>
</header>
```

### About Section

```html
<section aria-labelledby="creator-statistics" class="wrap" id="about">
  <div class="center rv">
    <span class="eyebrow"> ୨୧ a little about me </span>
    <h2 class="h2" id="creator-statistics">Person behind DrayzoSensei</h2>
    <p class="lead">
      Hey! I'm just a guy who loves gaming, creativity, and bringing ideas
      to life. I enjoy creating content, sharing memorable moments, and
      learning something new with every video.
    </p>
  </div>
</section>
```

### Platform Cards

Edit links and text:

```html
<a
  class="card plat rv"
  href="https://youtube.com/@yourchannel"
  rel="noopener noreferrer"
  target="_blank"
>
  <h3>YouTube</h3>
  <div class="big" id="youtube-big">197+</div>
  <div class="sub">subscribers &middot; @yourchannel</div>
  <ul id="youtube-ul">
    <li>95k views in 90 days</li>
    <li>375.4 watch hours</li>
    <li>+172 subscribers in 90 days</li>
    <li>46 uploads across Shorts, Videos &amp; Livestreams</li>
  </ul>
</a>
```

---

## 3. Change Stats Format

### Update Formatting Functions

Edit `js/update-stats.js`:

```javascript
// Current formatNumber function
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
}

// Alternative: No decimal places for k
function formatNumber(num) {
  if (num >= 1000000) {
    return Math.round(num / 1000000) + 'M';
  } else if (num >= 1000) {
    return Math.round(num / 1000) + 'k';
  }
  return num.toString();
}
```

### Add Custom Formatting

```javascript
// Add to update-stats.js
function formatNumberWithPlus(num) {
  return formatNumber(num) + '+';
}

function updateFormattedElement(id, value, suffix = '') {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = formatNumber(value) + suffix;
  }
}

// Use in updateSocialStats
updateFormattedElement('youtube-subscribers-2', stats.youtube.subscribers, '+');
```

---

## 4. Change Layout

### Adjust Section Spacing

Edit `css/styles.css`:

```css
section {
  padding: 72px 0;  /* Change to 56px 0 or 90px 0 */
}
```

### Change Card Padding

```css
.card {
  padding: 24px;  /* Change to 16px or 32px */
}
```

### Adjust Grid Columns

```css
.g4 {
  grid-template-columns: repeat(4, 1fr);
  /* Change to: 1fr 1fr 1fr */
}

.g3 {
  grid-template-columns: repeat(3, 1fr);
  /* Change to: 1fr 1fr */
}
```

### Change Border Radius

```css
:root {
  --radius: 26px;  /* Change to 16px or 32px */
}
```

---

## 5. Change Animations

### Adjust Animation Speed

Edit `css/styles.css`:

```css
/* Marquee */
.marquee .track {
  animation: scroll 42s linear infinite;
  /* Change to 30s or 60s */
}

/* Bob */
@keyframes bob {
  0%, 100% { transform: translateY(0) rotate(-1deg); }
  50% { transform: translateY(-8px) rotate(3deg); }
  /* Change -8px to -4px for subtler animation */
}

/* Reveal transition */
.rv {
  transition:
    opacity 0.7s,
    transform 0.7s cubic-bezier(0.34, 1.4, 0.64, 1);
  /* Change 0.7s to 0.5s or 1s */
}
```

### Add New Animation

```css
/* Add to styles.css */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Use in HTML */
.pulse {
  animation: pulse 2s ease-in-out infinite;
}
```

---

## 6. Add New Feature

### Example: Add Contact Email to Hero

#### 1. Update HTML

```html
<div class="hero-cta">
  <a class="btn pink" href="mailto:your@email.com">
    Contact Me
    <span class="h"> ✉️ </span>
  </a>
  <a
    class="btn pink"
    href="https://ig.me/m/drayzosensei"
    rel="noopener noreferrer"
    target="_blank"
  >
    Partner with me
    <span class="h"> 💖 </span>
  </a>
</div>
```

#### 2. Add CSS (Optional)

```css
.hero-cta .btn:nth-child(1) {
  border-color: var(--lav-deep);
}
```

---

## 7. Remove Feature

### Example: Remove Sparkle on Hover

#### In js/script.js:

```javascript
// Remove or comment out:
/*
window.addEventListener("pointermove", onPointerMove, { passive: true });
*/
```

#### Also remove the function:

```javascript
// Remove this entire function:
let lastSparkAt = 0;
let sparkFrame = 0;
const onPointerMove = (event) => {
  // ...
};
```

---

## 8. Add Analytics

### Google Analytics

Add to `index.html` `<head>`:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 9. Change Fonts

### Replace Fredoka

```css
:root {
  --font-heading: 'Roboto', sans-serif;
  --font-body: 'Open Sans', sans-serif;
}

h1, h2, h3, h4, h5, h6, .btn, .card, .nav-in {
  font-family: var(--font-heading);
}

body, p, li {
  font-family: var(--font-body);
}
```

### Google Fonts Import

```html
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
```

---

## 10. Responsive Breakpoints

### Adjust Breakpoints

Edit in `css/styles.css`:

```css
/* Current */
@media (max-width: 860px) { }
@media (max-width: 900px) { }
@media (max-width: 820px) { }
@media (max-width: 600px) { }
@media (max-width: 420px) { }

/* Custom example */
@media (max-width: 1024px) { }
@media (max-width: 768px) { }
@media (max-width: 480px) { }
```

---

## 11. Change Footer

### Update Footer Content

```html
<footer class="wrap">
  <div class="soc">
    <!-- Social links -->
  </div>
  <p>
    made with ♡ in Karachi &middot; &copy;
    <span class="currentYear"></span>
    Drayzo
  </p>
</footer>
```

Change "Karachi" to your city, and "Drayzo" to your name.

---

## 12. Add Social Platforms

### Example: Add TikTok

#### 1. Add Icon

```html
<symbol id="i-tiktok" viewBox="0 0 24 24">
  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.72 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
</symbol>
```

#### 2. Add Platform Card

```html
<a
  class="card plat rv"
  href="https://tiktok.com/@yourhandle"
  rel="noopener noreferrer"
  target="_blank"
>
  <span class="corner">
    <svg aria-hidden="true" class="lg" focusable="false">
      <use href="#i-tiktok"></use>
    </svg>
  </span>
  <div class="top">
    <div class="badge">
      <svg aria-hidden="true" class="lg" focusable="false">
        <use href="#i-tiktok"></use>
      </svg>
    </div>
    <h3>TikTok</h3>
  </div>
  <div class="big" id="tiktok-views">500k</div>
  <div class="sub">views &middot; @yourhandle</div>
  <ul>
    <li>100+ videos created</li>
    <li>5M+ total likes</li>
    <li>200k+ followers</li>
    <li>15M+ views all time</li>
  </ul>
</a>
```

#### 3. Update update-stats.js

```javascript
// In updateSocialStats function
updateKElement('tiktok-views', stats.tiktok.views);

// Add to stats.json
"tiktok": {
  "views": 500000,
  "likes": 5000000,
  "followers": 200000
}
```

---

## 13. Change Marquee Text

Edit in `js/script.js`:

```javascript
const marqueeWords = [
  "yourbrand",
  "gaming",
  "yourcity",
  "content creator",
  "live streams",
  "good vibes",
  "gaming community",
  "youtube",
  "discord.gg/YOURID",
  "creator journey",
];
```

---

## 14. Adjust Lightbox

### Change Maximum Image Size

```css
.lightbox img {
  max-width: min(1100px, 96vw);
  max-height: 90vh;
  /* Change to: max-width: min(800px, 95vw); */
}
```

### Change Border Color

```css
.lightbox img {
  border: 2px solid var(--pink-deep);
  /* Change to: border-color: var(--lav-deep); */
}
```

---

## 15. Performance Optimization

### Preload Critical Resources

Add to `index.html` `<head>`:

```html
<!-- Preload critical font -->
<link rel="preload" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@700&display=swap" as="style">
<link rel="preload" href="/js/script.js" as="script">
<link rel="preload" href="/js/update-stats.js" as="script">

<!-- Preconnect to Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

---

## Testing Checklist

After making changes, verify:

- [ ] All sections load correctly
- [ ] Stats update properly
- [ ] Menu works on mobile
- [ ] Marquee scrolls smoothly
- [ ] Scroll animations trigger
- [ ] Lightbox opens/closes
- [ ] Particles appear/disappear on tab change
- [ ] Sparkles on hover
- [ ] Burst on click
- [ ] Back to top button
- [ ] All colors applied
- [ ] Responsive at all breakpoints
- [ ] No console errors

---

## Common Customization Tasks

### Task: Change Background to Solid Color

```css
body {
  background: #1a000d;  /* Solid color instead of gradient */
}
```

### Task: Make Cards No Hover Effect

```css
.card:hover {
  transform: none;
  border-color: var(--pink-deep);
  box-shadow: none;
}
```

### Task: Remove Marquee

```css
.marquee {
  display: none;
}
```

### Task: Change Hero Background

```css
.hero {
  background: linear-gradient(135deg, var(--c1), var(--c3));
}
```

### Task: Add Border to Cards

```css
.card {
  border: 3px solid var(--pink-deep);
}
```

---

## Troubleshooting

### Changes Not Showing

1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+Shift+R)
3. Check for CSS selector specificity
4. Verify file paths are correct

### Syntax Errors

1. Check for unclosed braces `}`
2. Missing commas `,`
3. Invalid color codes `#`
4. Missing quotes `"`

### Console Errors

| Error | Solution |
|-------|----------|
| `Failed to load resource` | Check file paths |
| `SyntaxError: Unexpected token` | Check JSON/JS syntax |
| `TypeError: Cannot read property` | Check element exists |

---

## Resources

### CSS

- [CSS-Tricks](https://css-tricks.com/)
- [MDN CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [Flexbox Froggy](https://flexboxfroggy.com/)

### JavaScript

- [JavaScript.info](https://javascript.info/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [ES6 For Everyone](https://es6.io/)

### Tools

- [CSS Validator](https://jigsaw.w3.org/css-validator/)
- [JS Validato](https://jshint.com/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)

---

## Conclusion

The DrayzoSensei website is designed to be easily customizable. Most changes can be made without touching JavaScript.

**Best practices**:
- Make small changes and test frequently
- Keep a backup before major changes
- Document your customizations
- Use version control (git)

**Need help?** Check the console for errors and verify your changes match the original structure.

---

**Happy customizing! 🎉**