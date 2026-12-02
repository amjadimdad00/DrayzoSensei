# Quick Guide: Update Stats

**Open `config/stats.json` → Change numbers → Save → Refresh**

That's it! No coding needed.

## Where Stats Appear on Your Site

| What | Where on Site | How to Update in stats.json |
|------|---------------|----------------------------|
| YouTube Subscribers | Hero section & Social Reach | `socialStats.youtube.subscribers` |
| YouTube Views (90d) | Hero section & Social Reach | `socialStats.youtube.views90d` |
| YouTube Watch Hours | Social Reach | `socialStats.youtube.watchHours` |
| Instagram Views | Hero, Social Reach | `socialStats.instagram.views90d` |
| Instagram Profile Interactions | Social Reach | `socialStats.instagram.profileInteractions` |
| Discord Members | Hero, About, Discord Section | `socialStats.discord.members` |
| Discord Online | About, Discord Section | `socialStats.discord.onlineNow` |
| Discord Invite Uses | Discord Section | `socialStats.discord.inviteUses` |
| Audience Age % | Audience section bars | `audience.ageRanges[].percentage` |
| Country % | Audience section bars | `audience.topCountries[].percentage` |
| Non-followers % | Social Reach donut chart | `audience.nonFollowersPercentage` |

## What Gets Auto-Formatted

| You Enter | Shows On Site |
|-----------|---------------|
| `95004` | `95k` |
| `9797` | `9.79k` |
| `97.7` | `97.7%` |
| `33` | `33+` |

## What Gets Auto-Calculated

| Formula | Example |
|---------|---------|
| Non-followers = views × (percentage / 100) | `9797 × 0.977 = 9572` |

## Example: Let's say you got 220 subscribers

Before:
```json
{
  "socialStats": {
    "youtube": {
      "subscribers": 197
    }
  }
}
```

After:
```json
{
  "socialStats": {
    "youtube": {
      "subscribers": 220
    }
  }
}
```

Refresh your site - all 197s become 220s automatically!