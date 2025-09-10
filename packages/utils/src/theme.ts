export const themeUtils = {
  /**
   * Toggle between light and dark theme
   */
  toggleTheme: () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    return newTheme;
  },

  /**
   * Get current theme
   */
  getCurrentTheme: (): 'light' | 'dark' => {
    return document.documentElement.getAttribute('data-theme') as 'light' | 'dark' || 'dark';
  },

  /**
   * Initialize theme from localStorage or system preference
   */
  initializeTheme: () => {
    const savedTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const theme = savedTheme || systemTheme;
    
    document.documentElement.setAttribute('data-theme', theme);
    return theme;
  }
};