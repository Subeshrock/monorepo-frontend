/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],
  theme: {
    extend: {
      colors: {
        border: 'oklch(92.2% 0 0)', // Example
        ring: 'oklch(70.8% 0 0)',
        background: 'oklch(100% 0 0)',
        foreground: 'oklch(14.5% 0 0)',
        // etc.
      },
    },
  },
  plugins: [],
}

