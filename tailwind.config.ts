import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans Thai"', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        serif: ['"IBM Plex Sans Thai"', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        prompt: ['"IBM Plex Sans Thai"', 'sans-serif'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',

        // Refined Architectural & Sensea-inspired tokens
        evergreen: {
          DEFAULT: '#162A2B',
          light: '#1E3738',
          dark: '#0F1E1F',
        },
        linen: {
          DEFAULT: '#F4F1E9',
          card: '#FAF8F2',
          border: '#E0DCD1',
        },
        sage: {
          DEFAULT: '#5E6C5B',
          hover: '#6A7A67',
          pale: '#E5E3BC',
        },
        ink: {
          DEFAULT: '#2B2B26',
          muted: '#5A5A52',
          ivory: '#FDFCF7',
        },
        // Keep oasel aliases mapped cleanly for inner pages
        oasel: {
          bg: '#F4F1E9',
          paper: '#FAF8F2',
          card: '#FAF8F2',
          panel: '#F4F1E9',
          well: 'rgba(22, 42, 43, 0.06)',
          ink: '#2B2B26',
          'ink-2': '#42443C',
          muted: '#5E6C5B',
          line: '#E0DCD1',
          'line-2': '#D2CEC2',
          lime: '#E5E3BC',
          'lime-hover': '#D8D6A8',
          'lime-deep': '#162A2B',
          'lime-soft': 'rgba(229, 227, 188, 0.35)',
          butter: '#E5E3BC',
          mint: '#D6E2D5',
          sand: '#E8E3D8',
          dusk: '#162A2B',
          'dusk-card': '#1E3738',
          'dusk-ink': '#FDFCF7',
        }
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - var(--gap)))' },
        },
        'marquee-vertical': {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(calc(-100% - var(--gap)))' },
        },
        'shimmer-slide': {
          to: { transform: 'translate(calc(100cqw - 100%), 0)' },
        },
        'spin-around': {
          '0%': { transform: 'translateZ(0) rotate(0)' },
          '15%, 35%': { transform: 'translateZ(0) rotate(90deg)' },
          '65%, 85%': { transform: 'translateZ(0) rotate(270deg)' },
          '100%': { transform: 'translateZ(0) rotate(360deg)' },
        },
        'border-beam': {
          '100%': { 'offset-distance': '100%' },
        },
        orbit: {
          '0%': {
            transform: 'rotate(0deg) translateY(calc(var(--radius) * 1px)) rotate(0deg)',
          },
          '100%': {
            transform: 'rotate(360deg) translateY(calc(var(--radius) * 1px)) rotate(-360deg)',
          },
        },
      },
      animation: {
        marquee: 'marquee var(--duration) infinite linear',
        'marquee-vertical': 'marquee-vertical var(--duration) infinite linear',
        'shimmer-slide': 'shimmer-slide var(--speed) ease-in-out infinite alternate',
        'spin-around': 'spin-around calc(var(--speed) * 2) infinite linear',
        'border-beam': 'border-beam calc(var(--duration)*1s) infinite linear',
        orbit: 'orbit calc(var(--duration)*1s) linear infinite',
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '32px',
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1.25rem',
          sm: '2rem',
          lg: '3rem',
          xl: '4rem',
          '2xl': '5rem',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1360px',
        },
      },
    }
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
