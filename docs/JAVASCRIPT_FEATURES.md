# JavaScript Features Guide

## Overview

This document details all client-side JavaScript functionality in the DrayzoSensei website. The site uses vanilla JavaScript with no external dependencies.

---

## Files Overview

| File | Size | Purpose |
|------|------|---------|
| `script.js` | ~11KB | Main site functionality |
| `update-stats.js` | ~6KB | Stats display and formatting |

---

## Execution Order

```mermaid
graph LR
    A[DOMContentLoaded] --> B[update-stats.js]
    A --> C[script.js]
    B --> D[Fetch stats.json]
    C --> E[Menu toggle]
    C --> F[Marquee]
    C --> G[Reveal animations]
    C --> H[Lightbox]
    C --> I[Particle background]
    C --> J[Sparkle effects]
```

---

## update-stats.js

### Purpose

Fetches `config/stats.json` and updates all stat displays on the page.

### Execution

```javascript
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const response = await fetch('config/stats.json');
    if (!response.ok) throw new Error('Failed to load stats.json');
    const data = await response.json();
    
    updateSocialStats(data.socialStats, data.audience);
    updateAudienceStats(data.audience, data.socialStats);
  } catch (error) {
    console.error('Failed to load stats:', error);
  }
});
```

### Functions

#### `formatNumber(num)`

Formats numbers as k or M:

```javascript
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';  // 1500000 → "1.5M"
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';     // 95004 → "95k"
  }
  return num.toString();                         // 9797 → "9797"
}
```

**Usage**: YouTube views, Instagram views, Discord members

---

#### `formatNumberCommas(num)`

Formats numbers with commas:

```javascript
function formatNumberCommas(num) {
  return num.toLocaleString();  // 9797 → "9,797"
}
```

**Usage**: YouTube subscribers, Instagram profile interactions

---

#### `calculateNonFollowers(totalViews, nonFollowerPercentage)`

Calculates non-follower count:

```javascript
function calculateNonFollowers(totalViews, nonFollowerPercentage) {
  return Math.round(totalViews * (nonFollowerPercentage / 100));
}
// Example: 9797 × 0.977 = 9572
```

**Usage**: Social reach donut chart

---

#### `updateElement(id, value)`

Updates text content by ID:

```javascript
function updateElement(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}
```

**Usage**: Simple text updates

---

#### `updateSocialStats(stats, audience)`

Updates all social media stats:

```javascript
function updateSocialStats(stats, audience) {
  // YouTube
  updateCommaElement('youtube-subscribers', stats.youtube.subscribers);
  updateKElement('youtube-views', stats.youtube.views90d);
  
  // Instagram
  updateKElement('instagram-views', stats.instagram.views90d);
  
  // Discord
  updateElement('discord-members', stats.discord.members + '+');
  
  // Platform cards
  // ... (updates all platform card content)
  
  // Social reach bars
  const youtubeBarPercent = Math.round((stats.youtube.views90d / totalForBars) * 100);
  if (youtubeBarFill) youtubeBarFill.style.width = `${youtubeBarPercent}%`;
}
```

**Elements updated**:
- Hero section stats (YouTube, Instagram, Discord)
- Platform cards (all 3 platforms)
- Social reach section
- Stats grid cards

---

#### `updateAudienceStats(audience, stats)`

Updates all audience analytics:

```javascript
function updateAudienceStats(audience, stats) {
  // Age range bars
  ageFillElements.forEach((el, idx) => {
    const percentage = audience.ageRanges[idx].percentage;
    el.style.width = `${percentage}%`;
  });
  
  // Country bars
  countryFillElements.forEach((el, idx) => {
    const percentage = audience.topCountries[idx].percentage;
    el.style.width = `${percentage}%`;
  });
  
  // Non-followers percentage
  updateElement('non-followers-percentage', `${audience.nonFollowersPercentage}%`);
  
  // Donut copy
  const nonFollowers = calculateNonFollowers(stats.instagram.views90d, audience.nonFollowersPercentage);
  donutCopyEl.textContent = `${nonFollowers} of ${stats.instagram.views90d} views were people who didn't already follow me.`;
}
```

**Elements updated**:
- Age range bars (5 bars)
- Country bars (5 bars)
- Non-followers percentage
- Donut chart copy

---

## script.js

### Main Structure

```javascript
(() => {
  // All functionality wrapped in IIFE
  // Avoids global scope pollution
})();
```

### 1. Marquee Scroller

#### Purpose

Scrolling brand message at the top of the page.

#### Code

```javascript
const marqueeWords = [
  "drayzosensei",
  "gaming",
  "karachi",
  "content creator",
  "live streams",
  "good vibes",
  "gaming community",
  "youtube",
  "discord.gg/AuHjm4zj4H",
  "creator journey",
];

const marqueeItems = marqueeWords
  .map((word) => `<span>${word}</span><span class="hearty">♡</span>`)
  .join("");

document.getElementById("mq").innerHTML = marqueeItems + marqueeItems;
```

#### Features

- **Double content**: Items duplicated for seamless infinite scroll
- **Linear animation**: 42 seconds for full scroll
- **Continuous loop**: No reset delay

#### CSS

```css
.marquee .track {
  animation: scroll 42s linear infinite;
}

@keyframes scroll {
  to { transform: translateX(-50%); }
}
```

---

### 2. Current Year

#### Purpose

Automatically displays the current year in footer and eyebrow.

#### Code

```javascript
document.querySelectorAll(".currentYear").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
```

**Output**: `2026` (automatically updates yearly)

---

### 3. Mobile Menu Toggle

#### Purpose

Hamburger menu for mobile devices.

#### Code

```javascript
const menuToggle = document.getElementById("menuToggle");
const siteLinks = document.getElementById("site-links");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  siteLinks.classList.toggle("open", !isOpen);
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});
```

#### Features

- **Responsive**: Only active at ≤820px
- **ARIA accessible**: `aria-expanded` state
- **Focus management**: Returns focus to toggle on close
- **Escape key**: Closes menu on Esc

#### CSS Media Query

```css
@media (max-width: 820px) {
  .menu-toggle { display: inline-flex; }
  .links { position: absolute; }
  .links.open { display: flex; }
}
```

---

### 4. Scroll Reveal (Intersection Observer)

#### Purpose

Reveal elements as they enter the viewport.

#### Code

```javascript
const revealElements = document.querySelectorAll(".rv");
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.1 }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});
```

#### Features

- **IntersectionObserver**: Performance-optimized
- **Threshold**: 10% visible triggers reveal
- **Single run**: Unobserves after reveal
- **Staggered delay**: Elements animate in sequence

#### CSS

```css
.rv {
  opacity: 0;
  transform: translateY(30px) scale(0.97);
  transition: opacity 0.7s, transform 0.7s cubic-bezier(0.34, 1.4, 0.64, 1);
}

.rv.in {
  opacity: 1;
  transform: none;
}
```

---

### 5. Back to Top Button

#### Purpose

Smooth scroll to top when button is clicked.

#### Code

```javascript
const topButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  const shouldShow = window.scrollY > 600;
  topButton.classList.toggle("on", shouldShow);
}, { passive: true });

topButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: reduceMotion ? "auto" : "smooth",
  });
});
```

#### Features

- **Threshold**: Shows after 600px scroll
- **Throttled**: Uses `requestAnimationFrame` to avoid scroll thrashing
- **Reduced motion**: Falls back to instant scroll
- **Smooth**: Uses browser's native smooth scroll

---

### 6. Lightbox (Image Preview)

#### Purpose

Enlarged image preview with keyboard navigation.

#### Code

```javascript
const lightbox = document.getElementById("lb");
const lightboxImage = lightbox.querySelector("img");
const proofGrid = document.getElementById("proofGrid");

// Open lightbox
proofGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest(".proof-open");
  if (!trigger) return;
  
  const figure = trigger.closest("figure.rv");
  if (figure) {
    const image = figure.querySelector("img");
    lightboxImage.src = image.currentSrc || image.src;
    lightbox.classList.add("on");
    lightbox.setAttribute("aria-hidden", "false");
    lightbox.setAttribute("aria-modal", "true");
  }
});

// Close lightbox
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});
```

#### Features

- **Click to open**: On proof grid images
- **Click to close**: On overlay or close button
- **Escape key**: Closes with Esc
- **Focus trap**: Closes only, no full trap
- **Image alt**: Preserves original alt text
- **Reduced motion**: No animation if preferred

#### CSS

```css
.lightbox {
  position: fixed;
  z-index: 300;
  inset: 0;
  background: #000e;
  display: none;
  align-items: center;
  justify-content: center;
}

.lightbox.on {
  display: flex;
  animation: fade 0.2s ease-out;
}
```

---

### 7. Particle Background (Canvas)

#### Purpose

Decorative floating emojis on the background.

#### Code

```javascript
const canvas = document.getElementById("bg");
const context = canvas.getContext("2d");

const glyphs = ["♡", "✦", "✧", "⋆", "♥", "✿", "🎀", "🍒", "🌹"];
const colors = ["#70012b", "#5d0124", "#a3134a", "#ff7aa8", "#ffb3cc", "#ffe4ec"];

const makeParticle = () => ({
  x: Math.random() * canvasWidth,
  y: canvasHeight + 40 * pixelRatio,
  size: (10 + 18 * Math.random()) * pixelRatio,
  speed: (0.25 + 0.55 * Math.random()) * pixelRatio,
  sway: Math.random() * Math.PI * 2,
  swaySpeed: 0.4 + 1.2 * Math.random(),
  rotation: 6 * Math.random(),
  rotationSpeed: (Math.random() - 0.5) * 0.02,
  glyph: glyphs[(Math.random() * glyphs.length) | 0],
  color: colors[(Math.random() * colors.length) | 0],
  opacity: 0.35 + 0.45 * Math.random(),
  twinkle: 6 * Math.random(),
});

const drawParticles = (time) => {
  context.clearRect(0, 0, canvasWidth, canvasHeight);
  particles.forEach((particle) => {
    particle.y -= particle.speed;
    particle.sway += 0.012;
    particle.rotation += particle.rotationSpeed;
    particle.x += Math.sin(particle.sway) * particle.swaySpeed * 0.5;
    
    if (particle.y < -40 * pixelRatio) {
      Object.assign(particle, makeParticle(false));
    }
    
    // Draw particle with rotation and opacity
  });
  animationFrame = requestAnimationFrame(drawParticles);
};
```

#### Features

- **10 particles**: Dynamic based on screen width
- **Random properties**: Each particle is unique
- **Recycling**: Particles reset at top after leaving screen
- **Canvas optimization**: Uses `requestAnimationFrame`
- **Visibility change**: Pauses when tab hidden
- **Reduced motion**: Skips if preferred

---

### 8. Clouds

#### Purpose

Floating background clouds.

#### Code

```javascript
for (let index = 0; index < 3; index += 1) {
  const cloud = document.createElement("div");
  cloud.className = "cloud";
  cloud.innerHTML = `<svg width="${120 + 40 * index}" viewBox="0 0 120 60">
    <path d="M25 50a18 18 0 0 1 2-36 24 24 0 0 1 44-4 20 20 0 0 1 30 18 14 14 0 0 1-4 22z" fill="#4b011d" opacity=".55"/>
  </svg>`;
  cloud.style.top = `${12 + 28 * index}%`;
  cloud.style.animationDuration = `${60 + 25 * index}s`;
  cloud.style.animationDelay = `${-22 * index}s`;
  document.body.append(cloud);
}
```

#### Features

- **3 clouds**: Different sizes and speeds
- **CSS animation**: `float-x` for horizontal movement
- **Different delays**: Creates organic feel
- **SVG path**: Single cloud shape, resized

#### CSS

```css
@keyframes float-x {
  0% { transform: translateX(-200px); }
  100% { transform: translateX(calc(100vw + 200px)); }
}
```

---

### 9. Sparkle on Hover

#### Purpose

Sparkle effect when moving mouse.

#### Code

```javascript
let lastSparkAt = 0;
let sparkFrame = 0;

const onPointerMove = (event) => {
  const now = performance.now();
  if (now - lastSparkAt < 45 || event.pointerType !== "mouse" || sparkFrame) return;
  lastSparkAt = now;
  sparkFrame = requestAnimationFrame(() => {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.textContent = ["✦", "♡", "✧", "⋆"][(Math.random() * 4) | 0];
    spark.style.left = `${event.clientX}px`;
    spark.style.top = `${event.clientY}px`;
    spark.style.setProperty("--dx", `${Math.random() * 30 - 15}px`);
    spark.style.setProperty("--dy", `${10 + Math.random() * 25}px`);
    document.body.append(spark);
    window.setTimeout(() => spark.remove(), 900);
    sparkFrame = 0;
  });
};

window.addEventListener("pointermove", onPointerMove, { passive: true });
```

#### Features

- **45ms cooldown**: Prevents spamming
- **Mouse only**: Only on mouse (not touch)
- **4 spark types**: Random selection
- **Random direction**: Creates natural scatter
- **Cleanup**: Removes after 900ms

#### CSS

```css
.spark {
  position: fixed;
  z-index: 200;
  pointer-events: none;
  animation: sparkfade 0.9s forwards;
}

@keyframes sparkfade {
  to {
    transform: translate(var(--dx), var(--dy)) scale(0.2) rotate(120deg);
    opacity: 0;
  }
}
```

---

### 10. Click Burst

#### Purpose

Explosion effect on click.

#### Code

```javascript
window.addEventListener("click", (event) => {
  const fragment = document.createDocumentFragment();
  const bursts = [];
  
  for (let index = 0; index < 8; index += 1) {
    const burst = document.createElement("span");
    const angle = (index / 8) * Math.PI * 2;
    const distance = 40 + Math.random() * 30;
    burst.className = "burst";
    burst.textContent = ["💖", "💜", "✨", "🎀"][index % 4];
    burst.style.left = `${event.clientX - 9}px`;
    burst.style.top = `${event.clientY - 9}px`;
    burst.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    burst.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    fragment.appendChild(burst);
    bursts.push(burst);
  }
  
  document.body.appendChild(fragment);
  window.setTimeout(() => {
    bursts.forEach((burst) => burst.remove());
  }, 800);
});
```

#### Features

- **8 particles**: Circular explosion
- **4 colors**: Alternating hearts
- **Circular distribution**: Uses trigonometry
- **Random distance**: 40-70px range
- **Cleanup**: Removes after 800ms

#### CSS

```css
.burst {
  position: fixed;
  z-index: 200;
  pointer-events: none;
  animation: burst 0.8s forwards;
}

@keyframes burst {
  to {
    transform: translate(var(--dx), var(--dy)) scale(0.4);
    opacity: 0;
  }
}
```

---

## Performance Optimizations

### 1. requestAnimationFrame

All animations use `requestAnimationFrame` for smooth 60fps rendering.

```javascript
let animationFrame = 0;
const drawParticles = (time) => {
  // ... draw logic
  animationFrame = requestAnimationFrame(drawParticles);
};
```

### 2. Passive Event Listeners

Scroll listener uses passive option for better performance.

```javascript
window.addEventListener("scroll", () => {
  // ... scroll logic
}, { passive: true });
```

### 3. Debouncing/Throttling

Scroll and resize events are debounced.

```javascript
let resizeFrame = 0;
const onResize = () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(resizeCanvas);
};
```

### 4. Object Recycling

Particle objects are reused via `Object.assign()`.

```javascript
Object.assign(particle, makeParticle(false));
```

### 5. DocumentFragment

Multiple DOM nodes appended in a single operation.

```javascript
const fragment = document.createDocumentFragment();
// ... append nodes to fragment
document.body.appendChild(fragment);
```

---

## Accessibility Features

### 1. Reduced Motion

```javascript
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  // Skip animations
}
```

### 2. Visibility Change

Canvas pauses when tab is hidden.

```javascript
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    cancelAnimationFrame(animationFrame);
  }
});
```

### 3. Focus Management

Menu and lightbox handle focus properly.

```javascript
// Menu: Returns focus to toggle on close
// Lightbox: Closes and focuses trigger element
```

---

## Browser Compatibility

| Feature | Support |
|---------|---------|
| `fetch()` | Chrome 42+, Firefox 39+, Safari 10.1+ |
| `IntersectionObserver` | Chrome 51+, Firefox 55+, Safari 12.1+ |
| `requestAnimationFrame` | All modern browsers |
| `CSS variables` | Chrome 49+, Firefox 43+, Safari 9.1+ |
| `async/await` | Chrome 55+, Firefox 52+, Safari 10.1+ |

**Graceful degradation**: Older browsers show content without animations.

---

## Error Handling

### Stats Load Failure

```javascript
try {
  const response = await fetch('config/stats.json');
  if (!response.ok) throw new Error('Failed to load stats.json');
  const data = await response.json();
} catch (error) {
  console.error('Failed to load stats:', error);
}
```

**Result**: Console error, page continues without stats update.

---

## Debugging

### Open Console

Press F12 and go to the Console tab.

### Common Issues

| Issue | Solution |
|-------|----------|
| Stats not updating | Check `config/stats.json` exists, check console for errors |
| Particles not showing | Check browser supports canvas, check console for errors |
| Menu not toggling | Check JS loaded, check console for errors |
| Lightbox not opening | Check elements have IDs, check console for errors |

---

## Conclusion

The site uses efficient, vanilla JavaScript with no dependencies. All functionality is built on modern browser APIs with graceful degradation for older browsers.

**Key patterns**:
- IIFE to avoid global scope
- Event delegation for dynamic elements
- IntersectionObserver for scroll animations
- requestAnimationFrame for smooth animations
- Reduced motion support
- Accessibility first