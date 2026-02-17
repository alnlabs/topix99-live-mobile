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
  },

  // Environment
  IS_BETA: true,
  API_BASE_URL: 'https://api.topix99.live/v1',
};

/**
 * Helper to check if a feature is enabled
 */
export const isFeatureEnabled = (feature: keyof typeof APP_CONFIG.FEATURES) => {
  return APP_CONFIG.FEATURES[feature];
};
