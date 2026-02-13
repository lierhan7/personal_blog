/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef7ff",
          100: "#d8ecff",
          200: "#b9deff",
          300: "#89cbff",
          400: "#52aeff",
          500: "#2a8bff",
          600: "#136bfa",
          700: "#0c55e6",
          800: "#1145ba",
          900: "#143d92",
          950: "#112759",
        },
        accent: {
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
        },
        cyber: {
          cyan: "#06b6d4",
          purple: "#a855f7",
          blue: "#3b82f6",
          green: "#10b981",
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans SC"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', '"Fira Code"', "monospace"],
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": theme("colors.gray.300"),
            "--tw-prose-headings": theme("colors.white"),
            "--tw-prose-links": theme("colors.cyan.400"),
            "--tw-prose-bold": theme("colors.white"),
            "--tw-prose-code": theme("colors.cyan.300"),
            "--tw-prose-pre-bg": "rgba(0, 0, 0, 0.5)",
            "--tw-prose-pre-code": theme("colors.gray.200"),
            "--tw-prose-quotes": theme("colors.gray.300"),
            "--tw-prose-quote-borders": theme("colors.cyan.500"),
            "--tw-prose-hr": theme("colors.gray.700"),
            "h1, h2, h3, h4": {
              "scroll-margin-top": "5rem",
            },
            code: {
              padding: "0.2em 0.4em",
              borderRadius: "0.25rem",
              backgroundColor: "rgba(6, 182, 212, 0.1)",
              fontWeight: "400",
              "&::before": { content: "none" },
              "&::after": { content: "none" },
            },
            "pre code": {
              padding: 0,
              backgroundColor: "transparent",
            },
            a: {
              textDecoration: "none",
              borderBottom: "1px solid rgba(6, 182, 212, 0.4)",
              transition: "border-color 0.2s",
              "&:hover": {
                borderBottomColor: theme("colors.cyan.400"),
              },
            },
            blockquote: {
              borderLeftWidth: "3px",
              fontStyle: "normal",
            },
          },
        },
      }),
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        glow: "glow 2s ease-in-out infinite alternate",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(6, 182, 212, 0.2)" },
          "100%": { boxShadow: "0 0 20px rgba(6, 182, 212, 0.4)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
