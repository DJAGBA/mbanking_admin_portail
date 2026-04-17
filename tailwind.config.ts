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
        primary: '#2563eb',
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
        ring: '#001f3f',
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
