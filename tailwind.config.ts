import type { Config } from 'tailwindcss';
const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00377D',
        'primary-foreground': '#ffffff',
        secondary: '#6b7280',
        'secondary-foreground': '#ffffff',
        destructive: '#ef4444',
        muted: '#f3f4f6',
        'muted-foreground': '#6b7280',
        background: '#ffffff',
        foreground: '#1f2937',
        border: '#e5e7eb',
        input: '#e5e7eb',
        ring: '#00377D',
        brand: {
          blue: '#00377D',
          yellow: '#FFDC00B2',
        },
        blue: {
          50: '#f0f3f9',
          100: '#e1e7f3',
          200: '#c3cfe7',
          300: '#a4b7db',
          400: '#869fd0',
          500: '#6787c4',
          600: '#496fb8',
          700: '#355793',
          800: '#28416d',
          900: '#00377D',
          950: '#162a63',
        },
      },
    },
    fontFamily: {
      sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      heading: ['var(--font-heading)', 'serif'],
      mono: ['var(--font-geist-mono)', 'monospace'],
    },
  },
};

export default config;