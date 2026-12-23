/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFBF8',
          100: '#FAF6F1',
          200: '#F4EDE4',
          300: '#EAE0D2',
        },
        blush: {
          100: '#F8EEF0',
          200: '#F0DCE1',
          300: '#E5C5CD',
          400: '#D4A5B0',
        },
        rose: {
          dusty: '#B87382',
          deep: '#8F4E5D',
          ink: '#703846',
        },
        lavender: {
          100: '#F1EEF6',
          200: '#E6E0EE',
          300: '#CFC5DC',
          muted: '#6E6385',
        },
        champagne: {
          100: '#F5EFE3',
          200: '#E5D5B8',
          300: '#C8A878',
          400: '#A88656',
        },
        ink: {
          DEFAULT: '#3A2B2E',
          soft: '#5E4A4E',
          muted: '#7B656A',
        },
        midnight: {
          900: '#16111D',
          800: '#1E1726',
          700: '#2A2036',
          600: '#3B2D4B',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Lora"', 'Georgia', 'serif'],
        hand: ['"Caveat"', 'cursive'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        paper: '0 10px 30px -10px rgba(58, 43, 46, 0.14), 0 2px 8px rgba(58, 43, 46, 0.06)',
        'paper-lg': '0 22px 50px -14px rgba(58, 43, 46, 0.18), 0 4px 14px rgba(58, 43, 46, 0.08)',
        polaroid: '0 14px 28px -8px rgba(58, 43, 46, 0.18), 0 4px 10px rgba(58, 43, 46, 0.07)',
        'polaroid-hover': '0 24px 44px -10px rgba(58, 43, 46, 0.25), 0 8px 18px rgba(58, 43, 46, 0.1)',
        seal: '0 6px 16px rgba(112, 56, 70, 0.35), inset 0 2px 4px rgba(255, 255, 255, 0.28)',
      },
      keyframes: {
        sway: {
          '0%, 100%': { transform: 'rotate(-1.5deg)' },
          '50%': { transform: 'rotate(1.5deg)' },
        },
        floatSoft: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.25', transform: 'scale(0.85)' },
          '50%': { opacity: '0.95', transform: 'scale(1.15)' },
        },
      },
      animation: {
        sway: 'sway 6s ease-in-out infinite',
        'float-soft': 'floatSoft 4.5s ease-in-out infinite',
        twinkle: 'twinkle 3.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
