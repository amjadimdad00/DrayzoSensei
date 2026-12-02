// Stats loader - updates HTML from stats.json
// Simple usage: just update values in stats.json and reload the page

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const response = await fetch('config/stats.json');
    if (!response.ok) throw new Error('Failed to load stats.json');
    const data = await response.json();
    
    console.log('Stats loaded:', data);
    
    // Update stats immediately to avoid FCP delay
    updateSocialStats(data.socialStats, data.audience);
    updateAudienceStats(data.audience, data.socialStats);
    
    console.log('Stats updated successfully:', data.lastUpdated);
  } catch (error) {
    console.error('Failed to load stats:', error);
  }
});

// Helper: Format numbers as k (e.g., 95004 -> "95k")
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
}

// Helper: Format numbers with commas (e.g., 9797 -> "9,797")
function formatNumberCommas(num) {
  return num.toLocaleString();
}

// Helper: Calculate non-followers from percentage
function calculateNonFollowers(totalViews, nonFollowerPercentage) {
  return Math.round(totalViews * (nonFollowerPercentage / 100));
}

// Helper: Update a single element by ID
function updateElement(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

// Helper: Update elements that need comma formatting
function updateCommaElement(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = formatNumberCommas(value);
}

// Helper: Update elements that need k formatting
function updateKElement(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = formatNumber(value);
}

// Helper: Update elements that need formatted number (with +)
function updateFormattedElement(id, value, suffix = '') {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = formatNumber(value) + suffix;
  }
}

function updateSocialStats(stats, audience) {
  console.log('updateSocialStats called');
  
  // Check if cards exist
  const allPlatformCards = document.querySelectorAll('.card.plat');
  console.log('All platform cards:', allPlatformCards.length);
  allPlatformCards.forEach((card, i) => {
    console.log(`Card ${i}:`, card.querySelector('h3')?.textContent);
  });
  
  // ========== YOUTUBE STATS ==========
  // Hero section - pstats
  updateCommaElement('youtube-subscribers', stats.youtube.subscribers);
  updateKElement('youtube-views', stats.youtube.views90d);
  
  // Platform card - YouTube
  const youtubeCard = document.querySelector('a[href*="youtube.com"].card.plat');
  if (youtubeCard) {
    const bigEl = youtubeCard.querySelector('.big');
    if (bigEl) bigEl.textContent = formatNumber(stats.youtube.subscribers) + '+';
    
    const subEl = youtubeCard.querySelector('.sub');
    if (subEl) subEl.textContent = `subscribers \u00B7 @drayzosensei`;
    
    const list = youtubeCard.querySelector('ul');
    if (list) {
      list.innerHTML = `
        <li>${formatNumber(stats.youtube.views90d)} views in 90 days</li>
        <li>${stats.youtube.watchHours} watch hours</li>
        <li>+${formatNumberCommas(stats.youtube.subscribers)} subscribers in 90 days</li>
        <li>${stats.youtube.uploads} uploads across Shorts, Videos &amp; Livestreams</li>
      `;
    }
  }
  
  // Social reach micro-stats
  updateElement('youtube-watch-hours-2', stats.youtube.watchHours);
  updateFormattedElement('youtube-subscribers-2', stats.youtube.subscribers, '+');
  updateKElement('youtube-views-2', stats.youtube.views90d);

  // ========== INSTAGRAM STATS ==========
  // Hero section - pstats
  updateKElement('instagram-views', stats.instagram.views90d);
  
  // About section
  updateElement('instagram-views-2', stats.instagram.views90d);
  updateFormattedElement('instagram-profile-interactions-2', stats.instagram.profileInteractions, '+');
  
  // Platform card - Instagram
  const instagramCard = document.querySelector('a[href*="instagram.com"].card.plat');
  if (instagramCard) {
    const bigEl = instagramCard.querySelector('.big');
    if (bigEl) bigEl.textContent = formatNumber(stats.instagram.views90d);
    
    const subEl = instagramCard.querySelector('.sub');
    if (subEl) subEl.textContent = `views \u00B7 @drayzosensei`;
    
    const list = instagramCard.querySelector('ul');
    if (list) {
      const nonFollowers = calculateNonFollowers(stats.instagram.views90d, audience.nonFollowersPercentage);
      const percentage = audience.nonFollowersPercentage;
      
      list.innerHTML = `
        <li>${formatNumber(stats.instagram.views90d)} views in 90 days</li>
        <li>${formatNumberCommas(nonFollowers)} views from non-followers (${percentage}%)</li>
        <li>${formatNumberCommas(stats.instagram.profileInteractions)}+ profile interactions, ${formatNumberCommas(stats.instagram.accountsEngaged)}+ accounts engaged</li>
        <li>Thank you for your support!</li>
      `;
    }
  }

  // ========== DISCORD STATS ==========
  // Hero section - pstats
  updateElement('discord-members', stats.discord.members + '+');
  
  // Platform card - Discord
  const discordCard = document.querySelector('a[href*="discord.gg"].card.plat');
  if (discordCard) {
    const bigEl = discordCard.querySelector('.big');
    if (bigEl) bigEl.textContent = stats.discord.members + '+';
    
    const subEl = discordCard.querySelector('.sub');
    if (subEl) subEl.textContent = `members \u00B7 discord.gg/AuHjm4zj4H`;
    
    const list = discordCard.querySelector('ul');
    if (list) {
      list.innerHTML = `
        <li>A growing community from the beginning</li>
        <li>Inclusive Pakistani gaming community, welcoming everyone regardless of gender</li>
        <li>Gaming, conversations &amp; shared moments</li>
        <li>Direct line to a loyal, engaged fanbase</li>
      `;
    }
  }
  
  // About section
  updateFormattedElement('discord-members-2', stats.discord.members, '+');
  updateFormattedElement('discord-online-2', stats.discord.onlineNow, '+');
  updateFormattedElement('discord-members-3', stats.discord.members, '+');
  updateFormattedElement('discord-online-3', stats.discord.onlineNow, '+');
  updateFormattedElement('discord-invite-uses-2', stats.discord.inviteUses, '+');
  
  // Social reach bars
  const totalForBars = stats.youtube.views90d + stats.instagram.views90d;
  const youtubeBarPercent = Math.round((stats.youtube.views90d / totalForBars) * 100);
  const instagramBarPercent = Math.round((stats.instagram.views90d / totalForBars) * 100);
  
  updateElement('youtube-bar-text', formatNumber(stats.youtube.views90d));
  updateElement('instagram-bar-text', formatNumber(stats.instagram.views90d));
  updateElement('discord-bar-text', stats.discord.members + '+');
  
  const youtubeBarFill = document.getElementById('youtube-bar-fill');
  const instagramBarFill = document.getElementById('instagram-bar-fill');
  
  if (youtubeBarFill) youtubeBarFill.style.width = `${youtubeBarPercent}%`;
  if (instagramBarFill) instagramBarFill.style.width = `${instagramBarPercent}%`;
}

function updateAudienceStats(audience, stats) {
  console.log('updateAudienceStats called with:', audience);
  
  // Update age range bars - update both bar width and percentage text
  const ageFillElements = document.querySelectorAll('.bar .track .fill[data-age-range]');
  console.log('Age fill elements found:', ageFillElements.length);
  ageFillElements.forEach((el, idx) => {
    const range = el.dataset.ageRange;
    const percentage = audience.ageRanges.find(a => a.range === range)?.percentage || 0;
    console.log(`Setting age fill ${idx} (${range}) width to ${percentage}%`);
    el.style.width = `${percentage}%`;
    
    // Update the percentage text in the label
    const parentBar = el.closest('.bar');
    if (parentBar) {
      const percentageSpan = parentBar.querySelector('.age-percentage');
      if (percentageSpan) percentageSpan.textContent = `${percentage}%`;
    }
  });
  
  // Update country bars - update both bar width and percentage text
  const countryFillElements = document.querySelectorAll('.bar .track .fill[data-country]');
  console.log('Country fill elements found:', countryFillElements.length);
  countryFillElements.forEach((el, idx) => {
    const country = el.dataset.country;
    const percentage = audience.topCountries.find(c => c.country === country)?.percentage || 0;
    console.log(`Setting country fill ${idx} (${country}) width to ${percentage}%`);
    el.style.width = `${percentage}%`;
    
    // Update the percentage text in the label
    const parentBar = el.closest('.bar');
    if (parentBar) {
      const percentageSpan = parentBar.querySelector('.country-percentage');
      if (percentageSpan) percentageSpan.textContent = `${percentage}%`;
    }
  });
  
  // Update non-followers percentage
  const nonFollowersEl = document.getElementById('non-followers-percentage');
  if (nonFollowersEl) nonFollowersEl.textContent = `${audience.nonFollowersPercentage}%`;
  
  // Update 18-34 age group percentage note
  const audience1834Percentage = audience.ageRanges
    .filter(a => a.range === '18-24' || a.range === '25-34')
    .reduce((sum, a) => sum + a.percentage, 0);
  const audienceNoteEl = document.getElementById('audiencenote');
  if (audienceNoteEl) {
    const percentageSpan = audienceNoteEl.querySelector('#audience-18-34-percentage');
    if (percentageSpan) percentageSpan.textContent = `${Math.round(audience1834Percentage)}%`;
  }
  
  // Update non-followers count in donut section
  const donutCopyEl = document.querySelector('.donut-copy');
  if (donutCopyEl) {
    const instagramViews = stats.instagram.views90d;
    const nonFollowers = calculateNonFollowers(instagramViews, audience.nonFollowersPercentage);
    
    const instagramViewsRaw = document.getElementById('instagram-views-raw');
    const instagramNonFollowersRaw = document.getElementById('instagram-non-followers-raw');
    
    if (instagramViewsRaw) instagramViewsRaw.textContent = formatNumberCommas(instagramViews);
    if (instagramNonFollowersRaw) instagramNonFollowersRaw.textContent = formatNumberCommas(nonFollowers);
    
    donutCopyEl.textContent = `${formatNumberCommas(nonFollowers)} of ${formatNumberCommas(instagramViews)} views were people who didn't already follow me.`;
  }
}