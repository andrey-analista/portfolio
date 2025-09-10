export const animationUtils = {
  /**
   * Liquid float animation keyframes
   */
  liquidFloat: {
    '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
    '50%': { transform: 'translateY(-20px) rotate(5deg)' }
  },

  /**
   * Neon pulse animation keyframes
   */
  neonPulse: {
    '0%': { boxShadow: '0 0 5px currentColor' },
    '100%': { boxShadow: '0 0 20px currentColor, 0 0 30px currentColor' }
  },

  /**
   * Glass shimmer animation keyframes
   */
  glassShimmer: {
    '0%': { backgroundPosition: '-200% 0' },
    '100%': { backgroundPosition: '200% 0' }
  },

  /**
   * Create smooth transition CSS
   */
  createTransition: (duration: number = 0.3, easing: string = 'ease-in-out') => {
    return `all ${duration}s ${easing}`;
  }
};