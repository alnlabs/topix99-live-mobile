/**
 * Topix99-Live App Configuration & Feature Flags
 * Use these flags to control phased rollout to the Play Store.
 */

export const APP_CONFIG = {
  VERSION: '1.0.0',

  // Feature Flags
  FEATURES: {
    ENABLE_COMMUNITY: false,       // V1.1: Posting, Likes, Comments
    ENABLE_NOTIFICATIONS: false,    // V1.2: Real-time alerts
    ENABLE_AI_SUMMARIES: false,     // V1.2: AI Content tools
    ENABLE_BOOKMARKS: false,        // V1.1: Save posts
    ENABLE_FOLLOW_AREA: false,      // V1.2: Geofence subscriptions
    ENABLE_RICH_TEXT: false,        // V1.1: Markdown rendering
    ENABLE_NEWS: true,              // V1.0: News feed from GNews API
  },

  // Environment
  IS_BETA: true,
  API_BASE_URL: 'https://api.topix99.live/v1',

  // News API Configuration
  NEWS_API: {
    BASE_URL: 'https://gnews.io/api/v4',
    API_KEY: 'YOUR_API_KEY_HERE', // Replace with your GNews API key
    DEFAULT_LANGUAGE: 'en',
    DEFAULT_COUNTRY: 'us',
  },
};

/**
 * Helper to check if a feature is enabled
 */
export const isFeatureEnabled = (feature: keyof typeof APP_CONFIG.FEATURES) => {
  return APP_CONFIG.FEATURES[feature];
};
