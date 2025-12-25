module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {} },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        vibe: {
          primary: '#06b6d4',        // teal-cyan
          'primary-focus': '#0891b2',
          secondary: '#f97316',      // warm orange
          accent: '#8b5cf6',         // violet
          neutral: '#111827',
          'base-100': '#ffffff',
          info: '#0ea5a4',
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444'
        }
      },
      {
        vibe_dark: {
          primary: '#2dd4bf',
          secondary: '#fb923c',
          accent: '#a78bfa',
          neutral: '#0b1220',
          'base-100': '#0f1724',
          info: '#34d399',
          success: '#34d399',
          warning: '#fbbf24',
          error: '#f87171'
        }
      }
    ]
  }
};
