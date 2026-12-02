# How to Update Stats

This site uses a simple JSON file to manage all statistics. No coding knowledge needed!

## File to Edit: `stats.json`

Open `config/stats.json` in any text editor (Notepad, VS Code, etc.) and update the values.

## What to Update

### Social Media Stats

**YouTube:**
- `subscribers` - Your current subscriber count (number)
- `views90d` - Views in last 90 days (number)
- `watchHours` - Watch hours in last 90 days (number with decimals)
- `uploads` - Number of uploads in last 90 days

**Instagram:**
- `views90d` - Total views in last 90 days (number)
- `profileInteractions` - Profile interactions count
- `accountsEngaged` - Accounts engaged count

**Discord:**
- `members` - Total Discord server members
- `onlineNow` - Current online members
- `inviteUses` - Invite link uses

### Audience Stats

**Age Ranges:**
Update the `percentage` values for each age group:
- `13-17` - Percentage of audience aged 13-17
- `18-24` - Percentage of audience aged 18-24
- `25-34` - Percentage of audience aged 25-34
- `35-44` - Percentage of audience aged 35-44
- `45+` - Percentage of audience aged 45+

**Top Countries:**
Update the `percentage` values for each country:
- `Pakistan` - Percentage from Pakistan
- `India` - Percentage from India
- `Bangladesh` - Percentage from Bangladesh
- `United States` - Percentage from United States
- `Brazil` - Percentage from Brazil

**Non-Followers:**
- `nonFollowersPercentage` - Percentage of views from non-followers (e.g., 97.7)

## How It Works

The system automatically:
1. **Formats numbers** - Converts 95004 to "95k", 9797 to "9.79k"
2. **Calculates non-followers** - Automatically calculates how many views come from non-followers based on your percentage
3. **Updates all instances** - Every time you see a stat (YouTube, Instagram, Discord), it updates everywhere it appears

## Example: Updating YouTube Subscribers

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