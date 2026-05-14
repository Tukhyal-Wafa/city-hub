// Storage utilities for consistent localStorage operations

export const storage = {
  // Get item from localStorage with error handling
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.warn(`Error reading from localStorage key "${key}":`, error);
      return defaultValue;
    }
  },

  // Set item in localStorage with error handling
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn(`Error writing to localStorage key "${key}":`, error);
      return false;
    }
  },

  // Remove item from localStorage
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error);
      return false;
    }
  },

  // Clear all localStorage
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.warn('Error clearing localStorage:', error);
      return false;
    }
  },

  // Check if key exists
  exists: (key) => {
    try {
      return localStorage.getItem(key) !== null;
    } catch (error) {
      return false;
    }
  }
};

// Provider-specific storage utilities
export const providerStorage = {
  getServices: (userId) => {
    return storage.get(`cityhub_provider_services_${userId}`, []);
  },

  setServices: (userId, services) => {
    return storage.set(`cityhub_provider_services_${userId}`, services);
  },

  removeServices: (userId) => {
    return storage.remove(`cityhub_provider_services_${userId}`);
  }
};