/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './projects/meridian-original/src/**/*.{html,ts}',
    './projects/meridian-abada/src/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#1C2B3A',
        'charcoal-dark': '#111B26',
        'charcoal-mid': '#2E4057',
        'steel-blue': '#4A7FA5',
        'steel-blue-dark': '#2E6285',
        'steel-blue-light': '#6A9FBF',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1400px',
      },
    },
  },
  plugins: [],
};

