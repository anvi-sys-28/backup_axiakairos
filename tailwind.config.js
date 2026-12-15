/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background, #09090b)',
        foreground: 'var(--foreground, #f4f4f5)',
        card: {
          DEFAULT: 'var(--card, #ffffff)',
          foreground: 'var(--card-foreground, #09090b)',
        },
        popover: {
          DEFAULT: 'var(--popover, #ffffff)',
          foreground: 'var(--popover-foreground, #09090b)',
        },
        muted: {
          DEFAULT: 'var(--muted, #27272a)',
          foreground: 'var(--muted-foreground, #a1a1aa)',
        },
        border: 'var(--border, rgba(255, 255, 255, 0.12))',
        input: 'var(--input, #e4e4e7)',
        primary: {
          DEFAULT: 'var(--primary, #2ff59b)',
          foreground: 'var(--primary-foreground, #08120d)',
        },
        destructive: 'var(--destructive, #ef4444)',
        ring: 'var(--ring, #2ff59b)',
        'chart-2': 'var(--chart-2, #2ff59b)',
        'chart-4': 'var(--chart-4, #f59e0b)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/container-queries'),
  ],
}
