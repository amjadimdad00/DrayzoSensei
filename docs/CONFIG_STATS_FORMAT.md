# stats.json Configuration Reference

## Overview

This document provides the complete schema and reference for `config/stats.json` - the central configuration file for all social media and audience statistics on the DrayzoSensei website.

---

## File Location

```
config/stats.json
```

---

## Complete Schema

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

## Field Reference

### Root Level

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `lastUpdated` | string | Yes | Date of last update (YYYY-MM-DD format) |
| `socialStats` | object | Yes | Social media statistics |
| `audience` | object | Yes | Audience analytics |

---

### socialStats Object

#### youtube Object

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `subscribers` | number | Yes | Current YouTube subscribers | `201` |
| `subscribers90d` | number | Yes | Subscribers gained in 90 days | `171` |
| `views90d` | number | Yes | Views in last 90 days | `95384` |
| `watchHours` | number | Yes | Watch hours in last 90 days | `377.4` |
| `uploads` | number | Yes | Uploads in last 90 days | `48` |

**Usage**:
- Hero section subscriber count
- Platform card YouTube stats
- Social reach section

---

#### instagram Object

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `views90d` | number | Yes | Total views in last 90 days | `11311` |
| `profileInteractions` | number | Yes | Profile interactions count | `754` |
| `accountsEngaged` | number | Yes | Accounts engaged count | `522` |

**Usage**:
- Hero section views
- About section Instagram stats
- Platform card Instagram stats
- Social reach donut chart

---

#### discord Object

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `members` | number | Yes | Total Discord server members | `34` |
| `onlineNow` | number | Yes | Current online members | `12` |
| `inviteUses` | number | Yes | Invite link uses | `26` |

**Usage**:
- Hero section member count
- Discord section stats
- Platform card Discord stats

---

### audience Object

#### ageRanges Array

| Index | Field | Type | Description | Example |
|-------|-------|------|-------------|---------|
| 0 | `range` | string | Age range label | `"13-17"` |
| 0 | `percentage` | number | Percentage for this range | `9.3` |
| 1 | `range` | string | Age range label | `"18-24"` |
| 1 | `percentage` | number | Percentage for this range | `14.1` |
| 2 | `range` | string | Age range label | `"25-34"` |
| 2 | `percentage` | number | Percentage for this range | `39.7` |
| 3 | `range` | string | Age range label | `"35-44"` |
| 3 | `percentage` | number | Percentage for this range | `26.1` |
| 4 | `range` | string | Age range label | `"45+"` |
| 4 | `percentage` | number | Percentage for this range | `10.8` |

**Required**: All 5 age ranges must be present in order.

**Usage**:
- Audience section age bars
- "51% of my audience is aged 18–34" note

---

#### topCountries Array

| Index | Field | Type | Description | Example |
|-------|-------|------|-------------|---------|
| 0 | `country` | string | Country name | `"Pakistan"` |
| 0 | `percentage` | number | Percentage from this country | `40.4` |
| 1 | `country` | string | Country name | `"India"` |
| 1 | `percentage` | number | Percentage from this country | `10.7` |
| 2 | `country` | string | Country name | `"Brazil"` |
| 2 | `percentage` | number | Percentage from this country | `3.6` |
| 3 | `country` | string | Country name | `"Bangladesh"` |
| 3 | `percentage` | number | Percentage from this country | `1.9` |
| 4 | `country` | string | Country name | `"United States"` |
| 4 | `percentage` | number | Percentage from this country | `1.5` |

**Required**: All 5 countries must be present in order.

**Usage**:
- Audience section country bars
- "Pakistani & Indian audience" note

---

#### nonFollowersPercentage

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `nonFollowersPercentage` | number | Yes | Percentage of Instagram views from non-followers | `97.8` |

**Formula**:
```
Non-Followers = Instagram Views × (nonFollowersPercentage / 100)
```

**Example Calculation**:
```
11311 × (97.8 / 100) = 11062
```

**Usage**:
- Donut chart percentage display
- "X of Y views were people who didn't already follow me" copy
- Non-followers count in donut section

---

## JSON Syntax Rules

### Valid Formats

#### Numbers

```json
// Integer
"subscribers": 201

// Decimal
"watchHours": 377.4

// Zero
"members": 0
```

#### Strings

```json
// ISO date
"lastUpdated": "2026-12-2"

// Labels
"range": "13-17"
"country": "Pakistan"
```

### Invalid Formats

```json
// ❌ Trailing commas
"subscribers": 201,

// ❌ Single quotes
"lastUpdated": '2026-12-2'

// ❌ Missing quotes
range: "13-17"

// ❌ Comments
// This is a comment
"subscribers": 201
```

---

## Validation Rules

### Must-Have Fields

| Section | Required Fields |
|---------|-----------------|
| Root | `lastUpdated`, `socialStats`, `audience` |
| socialStats | `youtube`, `instagram`, `discord` |
| youtube | `subscribers`, `subscribers90d`, `views90d`, `watchHours`, `uploads` |
| instagram | `views90d`, `profileInteractions`, `accountsEngaged` |
| discord | `members`, `onlineNow`, `inviteUses` |
| audience | `ageRanges`, `topCountries`, `nonFollowersPercentage` |
| ageRanges | 5 entries with `range` and `percentage` |
| topCountries | 5 entries with `country` and `percentage` |

### Percentages Must Sum

```json
// ageRanges percentages must equal 100
"ageRanges": [
  { "range": "13-17", "percentage": 9.3 },
  { "range": "18-24", "percentage": 14.1 },
  { "range": "25-34", "percentage": 39.7 },
  { "range": "35-44", "percentage": 26.1 },
  { "range": "45+", "percentage": 10.8 }
]
// Sum: 9.3 + 14.1 + 39.7 + 26.1 + 10.8 = 100.0 ✓

// topCountries percentages should total ~100
"topCountries": [
  { "country": "Pakistan", "percentage": 40.4 },
  { "country": "India", "percentage": 10.7 },
  { "country": "Brazil", "percentage": 3.6 },
  { "country": "Bangladesh", "percentage": 1.9 },
  { "country": "United States", "percentage": 1.5 }
]
// Sum: 40.4 + 10.7 + 3.6 + 1.9 + 1.5 = 58.1 (not all countries listed)
```

---

## Error Handling

### Invalid JSON

If `config/stats.json` contains invalid JSON, the site will:
1. Log an error to the browser console
2. Skip stats update
3. Show placeholder values

**Error Example**:
```json
{
  "socialStats": {
    "youtube": {
      "subscribers": 201,
      "views90d": 95384,
    }  // Trailing comma - invalid JSON
  }
}
```

**Console Error**:
```
Uncaught SyntaxError: Unexpected token } in JSON at position XXX
```

### Missing Fields

If a required field is missing:
- The site will show "0" or default values
- No error is thrown (JavaScript handles missing properties gracefully)

---

## Example Configurations

### 1. Minimum Valid Config

```json
{
  "lastUpdated": "2026-12-2",
  "socialStats": {
    "youtube": {
      "subscribers": 100,
      "subscribers90d": 50,
      "views90d": 5000,
      "watchHours": 100,
      "uploads": 10
    },
    "instagram": {
      "views90d": 1000,
      "profileInteractions": 100,
      "accountsEngaged": 50
    },
    "discord": {
      "members": 20,
      "onlineNow": 5,
      "inviteUses": 10
    }
  },
  "audience": {
    "ageRanges": [
      { "range": "13-17", "percentage": 10 },
      { "range": "18-24", "percentage": 30 },
      { "range": "25-34", "percentage": 30 },
      { "range": "35-44", "percentage": 20 },
      { "range": "45+", "percentage": 10 }
    ],
    "topCountries": [
      { "country": "Pakistan", "percentage": 50 },
      { "country": "India", "percentage": 20 },
      { "country": "United States", "percentage": 10 },
      { "country": "Bangladesh", "percentage": 10 },
      { "country": "Brazil", "percentage": 10 }
    ],
    "nonFollowersPercentage": 90
  }
}
```

### 2. Updated Config (After Growth)

```json
{
  "lastUpdated": "2026-12-2",
  "socialStats": {
    "youtube": {
      "subscribers": 250,
      "subscribers90d": 200,
      "views90d": 120000,
      "watchHours": 450.5,
      "uploads": 52
    },
    "instagram": {
      "views90d": 15000,
      "profileInteractions": 1000,
      "accountsEngaged": 700
    },
    "discord": {
      "members": 50,
      "onlineNow": 15,
      "inviteUses": 40
    }
  },
  "audience": {
    "ageRanges": [
      { "range": "13-17", "percentage": 8 },
      { "range": "18-24", "percentage": 20 },
      { "range": "25-34", "percentage": 40 },
      { "range": "35-44", "percentage": 22 },
      { "range": "45+", "percentage": 10 }
    ],
    "topCountries": [
      { "country": "Pakistan", "percentage": 45 },
      { "country": "India", "percentage": 15 },
      { "country": "United States", "percentage": 8 },
      { "country": "Bangladesh", "percentage": 5 },
      { "country": "Brazil", "percentage": 3 }
    ],
    "nonFollowersPercentage": 95
  }
}
```

---

## JSON Validation Tools

### Online Validators

- [JSONLint](https://jsonlint.com/)
- [JSON Validator](https://jsonformatter.curiousconcept.com/)

### VS Code Extensions

- **Prettier** - Auto-format and validate
- **JSON Tools** - Validation and schema support

---

## Automation

### Update Last Updated Date

When updating stats, update this field:

```json
"lastUpdated": "2026-12-2"
```

**Format**: YYYY-MM-DD (ISO 8601)

**Example**:
- December 2, 2026 → `"2026-12-2"`
- December 25, 2026 → `"2026-12-25"`
- January 1, 2027 → `"2027-1-1"`

---

## Schema Summary

```
{
  "lastUpdated": "string (date)",
  "socialStats": {
    "youtube": {
      "subscribers": "number",
      "subscribers90d": "number",
      "views90d": "number",
      "watchHours": "number",
      "uploads": "number"
    },
    "instagram": {
      "views90d": "number",
      "profileInteractions": "number",
      "accountsEngaged": "number"
    },
    "discord": {
      "members": "number",
      "onlineNow": "number",
      "inviteUses": "number"
    }
  },
  "audience": {
    "ageRanges": [
      { "range": "string", "percentage": "number" },
      // 5 entries required
    ],
    "topCountries": [
      { "country": "string", "percentage": "number" },
      // 5 entries required
    ],
    "nonFollowersPercentage": "number"
  }
}
```

---

## Related Documentation

- **STATS_SYSTEM.md**: How stats update system works
- **UPDATE_STATS_QUICK_GUIDE.md**: Quick reference for updating stats
- **STATS_INSTRUCTIONS.md**: Detailed instructions for updating stats

---

## Quick Start

1. Open `config/stats.json`
2. Update the numbers as needed
3. Update `lastUpdated` to today's date
4. Save the file
5. Refresh the site

That's it! All stats update automatically.