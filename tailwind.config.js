/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        redwood: {
          50: '#f0f5f1',
          100: '#dbe8dd',
          200: '#b8d2bc',
          300: '#8fb896',
          400: '#639b6d',
          500: '#457a50',
          600: '#33613e',
          700: '#2a4d33',
          800: '#1e3a26',
          900: '#132719',
          950: '#0b1a10',
        },
        sand: {
          50: '#fdfbf7',
          100: '#f7f1e7',
          200: '#efe4d0',
          300: '#e3d2b4',
          400: '#d3ba8e',
          500: '#c0a06b',
          600: '#a4834f',
          700: '#836740',
          800: '#655036',
          900: '#4d3e2c',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-headings': theme('colors.redwood.900'),
            '--tw-prose-body': theme('colors.redwood.800'),
            '--tw-prose-links': theme('colors.redwood.600'),
            '--tw-prose-bold': theme('colors.redwood.900'),
            '--tw-prose-bullets': theme('colors.redwood.400'),
            '--tw-prose-quotes': theme('colors.redwood.700'),
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
}