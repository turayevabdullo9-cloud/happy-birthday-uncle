// Key names for local storage
export const IMAGE_KEYS = {
  HERO_UNCLE: 'amakim_hero_uncle',
  HIKING_TRIP: 'amakim_hiking_trip',
  JUDO_VICTORY: 'amakim_judo_victory',
  TRADITIONAL_HOME: 'amakim_traditional_home',
};

// Default fallback images (which are the AI-generated samples in the project)
export const DEFAULT_IMAGES = {
  HERO_UNCLE: '/src/assets/images/traditional_home_1782626191059.jpg', // Default to traditional home photo
  HIKING_TRIP: '/src/assets/images/family_hiking_trip_1782626156588.jpg',
  JUDO_VICTORY: '/src/assets/images/judo_victory_1782626173967.jpg',
  TRADITIONAL_HOME: '/src/assets/images/traditional_home_1782626191059.jpg',
};

/**
 * Get image source (returns base64 from localStorage if it exists, otherwise falls back to default)
 */
export function getSavedImage(key: string): string {
  try {
    const saved = localStorage.getItem(key);
    if (saved) return saved;
  } catch (e) {
    console.error('Failed to load image from localStorage', e);
  }
  
  // Return corresponding default image
  if (key === IMAGE_KEYS.HERO_UNCLE) return DEFAULT_IMAGES.HERO_UNCLE;
  if (key === IMAGE_KEYS.HIKING_TRIP) return DEFAULT_IMAGES.HIKING_TRIP;
  if (key === IMAGE_KEYS.JUDO_VICTORY) return DEFAULT_IMAGES.JUDO_VICTORY;
  if (key === IMAGE_KEYS.TRADITIONAL_HOME) return DEFAULT_IMAGES.TRADITIONAL_HOME;
  
  return '';
}

/**
 * Save image to local storage
 */
export function saveImageToStore(key: string, base64: string): void {
  try {
    localStorage.setItem(key, base64);
  } catch (e) {
    console.error('Failed to save image to localStorage', e);
  }
}

/**
 * Reset all images to default
 */
export function resetAllImages(): void {
  try {
    localStorage.removeItem(IMAGE_KEYS.HERO_UNCLE);
    localStorage.removeItem(IMAGE_KEYS.HIKING_TRIP);
    localStorage.removeItem(IMAGE_KEYS.JUDO_VICTORY);
    localStorage.removeItem(IMAGE_KEYS.TRADITIONAL_HOME);
  } catch (e) {
    console.error('Failed to clear images', e);
  }
}
