# Stats Update System

## Overview

The DrayzoSensei site uses a centralized JSON configuration file (`config/stats.json`) to manage all social media and audience statistics. This system automatically formats numbers, calculates derived values, and updates statistics across multiple locations on the page.

---

## How It Works

```mermaid
graph LR
    A[config/stats.json] -->|fetch| B[update-stats.js]
    B -->|format| C[Number Formatting]
    B -->|calculate| D[Derived Stats]
    C & D -->|update| E[HTML Elements]
    E --> F[Multiple Page Locations]
```

1. **Page loads** → `update-stats.js` executes
2. **Fetches** `config/stats.json` via `fetch()`
3. **Formats numbers** (converts 95004 → "95k")
4. **Calculates non-followers** from percentage
5. **Updates all matching elements** by ID
6. **All instances update** automatically

---

## File to Edit

**Location**: `config/stats.json`

**Never edit** the JavaScript file to change stats — only edit the JSON file.

---

## JSON Structure

```json
{
  "lastUpdated": "2026-12-2",
  "socialStats": {
    "youtube": {
      "subscribers": 201,
      "subscribers90d": 171,
      "views90d": 95384,
      "watchHours": 377.4,
      "uploads": 48
    },
    "instagram": {
      "views90d": 11311,
      "profileInteractions": 754,
      "accountsEngaged": 522
    },
    "discord": {
      "members": 34,
      "onlineNow": 12,
      "inviteUses": 26
    }
  },
  "audience": {
    "ageRanges": [
      { "range": "13-17", "percentage": 9.3 },
      { "range": "18-24", "percentage": 14.1 },
      { "range": "25-34", "percentage": 39.7 },
      { "range": "35-44", "percentage": 26.1 },
      { "range": "45+", "percentage": 10.8 }
    ],
    "topCountries": [
      { "country": "Pakistan", "percentage": 40.4 },
      { "country": "India", "percentage": 10.7 },
      { "country": "Brazil", "percentage": 3.6 },
      { "country": "Bangladesh", "percentage": 1.9 },
      { "country": "United States", "percentage": 1.5 }
    ],
    "nonFollowersPercentage": 97.8
  }
}
```

---

## Number Formatting Rules

| Input Value | Output on Site | Example |
|-------------|----------------|---------|
| ≥ 1,000,000 | `X.XM` | 1500000 → `1.5M` |
| ≥ 1,000 | `X.Xk` | 95004 → `95k` |
| < 1,000 | `X` (no commas) | 9797 → `9797` |
| < 1,000 (comma format) | `X,XXX` | 9797 → `9,797` |
| Decimal | `X.X` | 377.4 → `377.4` |
| Integer + suffix | `X+` | 33 → `33+` |
| Percentage | `XX%` | 97.8 → `97.8%` |

### Format Functions (from update-stats.js)

```javascript
// Formats numbers as k/M (e.g., 95004 -> "95k")
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
}

// Formats numbers with commas (e.g., 9797 -> "9,797")
function formatNumberCommas(num) {
  return num.toLocaleString();
}
```

---

## Derived Calculations

### Non-Followers Calculation

The site automatically calculates non-followers from views and percentage:

```javascript
// nonFollowers = views × (percentage / 100)
// Example: 9797 × (97.7 / 100) = 9572
```

**Formula**:
```
Non-Followers = Instagram Views × (Non-Followers % / 100)
```

This is calculated in real-time and displayed in:
- Social reach section donut chart
- "X of Y views were people who didn't already follow me" copy

---

## Element Mapping

### YouTube Stats

| Element ID | Data Source | Format |
|------------|-------------|--------|
| `youtube-subscribers` | `socialStats.youtube.subscribers` | Comma format |
| `youtube-views` | `socialStats.youtube.views90d` | k format |
| `youtube-watch-hours-2` | `socialStats.youtube.watchHours` | Plain decimal |
| `youtube-subscribers-2` | `socialStats.youtube.subscribers` | k format with + |
| `youtube-views-2` | `socialStats.youtube.views90d` | k format |
| `youtube-big` | `socialStats.youtube.subscribers` | k format with + |
| `youtube-bar-text` | `socialStats.youtube.views90d` | k format |

### Instagram Stats

| Element ID | Data Source | Format |
|------------|-------------|--------|
| `instagram-views` | `socialStats.instagram.views90d` | k format |
| `instagram-views-2` | `socialStats.instagram.views90d` | Comma format |
| `instagram-profile-interactions-2` | `socialStats.instagram.profileInteractions` | k format with + |
| `instagram-big` | `socialStats.instagram.views90d` | k format |
| `instagram-views-raw` | `socialStats.instagram.views90d` | Comma format |
| `instagram-non-followers-raw` | Calculated | Comma format |

### Discord Stats

| Element ID | Data Source | Format |
|------------|-------------|--------|
| `discord-members` | `socialStats.discord.members` | Plain + |
| `discord-members-2` | `socialStats.discord.members` | k format with + |
| `discord-online-2` | `socialStats.discord.onlineNow` | k format with + |
| `discord-members-3` | `socialStats.discord.members` | k format with + |
| `discord-online-3` | `socialStats.discord.onlineNow` | k format with + |
| `discord-invite-uses-2` | `socialStats.discord.inviteUses` | k format with + |
| `discord-bar-text` | `socialStats.discord.members` | Plain + |

---

## Audience Bars

### Age Range Bars

| Data Attribute | Data Source |
|----------------|-------------|
| `data-age-range="13-17"` | `audience.ageRanges[0].percentage` |
| `data-age-range="18-24"` | `audience.ageRanges[1].percentage` |
| `data-age-range="25-34"` | `audience.ageRanges[2].percentage` |
| `data-age-range="35-44"` | `audience.ageRanges[3].percentage` |
| `data-age-range="45+"` | `audience.ageRanges[4].percentage` |

### Country Bars

| Data Attribute | Data Source |
|----------------|-------------|
| `data-country="Pakistan"` | `audience.topCountries[0].percentage` |
| `data-country="India"` | `audience.topCountries[1].percentage` |
| `data-country="Bangladesh"` | `audience.topCountries[2].percentage` |
| `data-country="United States"` | `audience.topCountries[3].percentage` |
| `data-country="Brazil"` | `audience.topCountries[4].percentage` |

---

## Non-Followers Elements

| Element ID | Content |
|------------|---------|
| `non-followers-percentage` | `audience.nonFollowersPercentage%` |
| `audience-18-34-percentage` | Sum of 18-24 + 25-34 percentages |
| `donut-copy` | "X of Y views were people who didn't already follow me" |

---

## Update Process

### Step 1: Edit stats.json
Open `config/stats.json` in any text editor and change the values:

```json
{
  "socialStats": {
    "youtube": {
      "subscribers": 220
    }
  }
}
```

### Step 2: Save the File
Save the changes (Ctrl+S / Cmd+S).

### Step 3: Refresh the Page
Press F5 or Ctrl+R to reload the page.

### Step 4: Verify Updates
All instances of the old value should now show the new value.

---

## Example Updates

### Update 1: YouTube Subscribers
**Before**:
```json
"youtube": {
  "subscribers": 197
}
```

**After**:
```json
"youtube": {
  "subscribers": 220
}
```

**Result**: All "197" instances become "220+".

---

### Update 2: Audience Age Ranges
**Before**:
```json
"ageRanges": [
  { "range": "18-24", "percentage": 14.2 },
  { "range": "25-34", "percentage": 36.8 }
]
```

**After**:
```json
"ageRanges": [
  { "range": "18-24", "percentage": 16.5 },
  { "range": "25-34", "percentage": 34.2 }
]
```

**Result**: Age bars resize and percentages update.

---

### Update 3: Instagram Views
**Before**:
```json
"instagram": {
  "views90d": 9797
}
```

**After**:
```json
"instagram": {
  "views90d": 12500
}
```

**Result**: 
- Shows "12.5k" instead of "9.79k"
- Non-followers recalculated: `12500 × 0.978 = 12,225`

---

## Troubleshooting

### Stats Not Updating
1. Check browser console (F12 → Console) for errors
2. Verify `config/stats.json` is accessible (no 404)
3. Ensure JSON is valid (no trailing commas, proper syntax)

### Wrong Formatting
- Numbers ≥ 1000 use k format (95004 → 95k)
- Numbers < 1000 use plain format (9797 → 9797)
- Use `.toLocaleString()` for comma formatting

### Calculations Wrong
- Non-followers = views × (percentage / 100)
- Example: 9797 × 0.977 = 9572

---

## Performance Notes

- Stats loaded on `DOMContentLoaded` event
- No blocking render (async fetch)
- Immediate DOM updates after data loads
- No external dependencies
- Minimal memory footprint

---

## Browser Compatibility

- **Chrome/Edge**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **Older browsers**: Graceful fallback (empty values)

---

**Tip**: Always test changes by refreshing the page before committing.