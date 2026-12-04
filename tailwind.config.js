/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F6F4EF',
        surface: '#FFFFFF',
        'surface-muted': '#EFECE4',
        ink: {
          DEFAULT: '#12131A',
          muted: '#525866',
          subtle: '#7B8191',
        },
        primary: {
          DEFAULT: '#E11D48',
          dark: '#BE123C',
          soft: '#FFF1F4',
        },
        navy: '#12131A',
        border: '#E5E1D8',
        success: '#15803D',
      },
      fontFamily: {
        display: ['"General Sans"', '"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'ambient': '0 10px 30px -10px rgba(18, 19, 26, 0.08), 0 2px 6px rgba(18, 19, 26, 0.03)',
        'ambient-hover': '0 20px 44px -12px rgba(18, 19, 26, 0.14), 0 4px 12px rgba(18, 19, 26, 0.05)',
        'bezel': '0 1px 2px rgba(18, 19, 26, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
        'primary-glow': '0 14px 32px -8px rgba(225, 29, 72, 0.36)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
    },
  },
  plugins: [],
};
