/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        game: {
          purple: "#6C5CE7",
          purpleDark: "#4834D4",
          purpleLight: "#A29BFE",
          pink: "#FF7675",
          yellow: "#FDCB6E",
          yellowLight: "#FFEAA7",
          blue: "#0984E3",
          blueLight: "#74B9FF",
          red: "#E74C3C",
          green: "#00B894",
          greenLight: "#55E6C1",
          bg: "#F4F6FB"
        }
      },
      fontFamily: {
        sans: ['Fredoka', 'Quicksand', 'sans-serif'],
      },
      boxShadow: {
        'game-sm': '0 4px 0 rgba(0, 0, 0, 0.15)',
        'game-md': '0 6px 0 rgba(0, 0, 0, 0.18)',
        'game-lg': '0 8px 0 rgba(0, 0, 0, 0.2)',
        'glow-purple': '0 0 25px rgba(108, 92, 231, 0.5)',
        'glow-yellow': '0 0 25px rgba(253, 203, 110, 0.6)',
      },
      animation: {
        'bounce-gentle': 'bounceGentle 2s infinite',
        'pulse-glow': 'pulseGlow 1.5s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(-3%)' },
          '50%': { transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
