/**
 * Tailwind config — HoopStats landing style guide
 * Tokens (colors, fonts, spacing, shadows, keyframes) live here.
 * Reusable component classes (.landing-grid, .section-label, .btn-hoopstats, etc.) live in app/globals.css @layer components.
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      /* HoopStats / landing style guide from design */
      colors: {
        court: {
          wood: "#d4a574",
          line: "#fff",
          key: "#e85d04",
        },
        /* Design system (theme vars for app) */
        surface: "var(--theme-surface)",
        "surface-alt": "var(--theme-surface-alt)",
        muted: "var(--theme-text-muted)",
        border: {
          DEFAULT: "var(--theme-border)",
          muted: "var(--theme-border-muted)",
        },
        primary: {
          DEFAULT: "var(--theme-primary)",
          hover: "var(--theme-primary-hover)",
        },
        success: {
          DEFAULT: "var(--theme-success)",
          hover: "var(--theme-success-hover)",
        },
        danger: {
          DEFAULT: "var(--theme-danger)",
          hover: "var(--theme-danger-hover)",
          bg: "var(--theme-danger-bg)",
        },
        warning: {
          bg: "var(--theme-warning-bg)",
          text: "var(--theme-warning-text)",
          border: "var(--theme-warning-border)",
        },
        "neutral-btn": {
          DEFAULT: "var(--theme-neutral-button)",
          hover: "var(--theme-neutral-button-hover)",
        },
        page: "var(--theme-page-bg)",
        modal: "var(--theme-modal-bg)",
        "card-dark": "var(--theme-card-dark)",
        content: "var(--theme-content-bg)",
        dropzone: "var(--theme-dropzone-bg)",
        "btn-ghost": "var(--theme-btn-ghost)",
        label: "var(--theme-label)",
        miss: "var(--theme-miss)",
        accent: "var(--theme-accent)",
        brand: "var(--theme-brand)",
        /* HoopStats landing palette */
        hoopstats: {
          bg: "#030303",
          panel: "#0a0a0a",
          elevated: "#111111",
          accent: "#FF2A00",
          "accent-glow": "rgba(255, 42, 0, 0.15)",
          "text-main": "#FFFFFF",
          muted: "#7A7A7A",
          "text-dark": "#333333",
          border: "#222222",
          "border-light": "#333333",
        },
      },
      fontFamily: {
        sans: ["var(--ds-font-body)", "system-ui", "sans-serif"],
        display: ["Bebas Neue", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        "body-landing": ["Manrope", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        "display-hero": ["clamp(4rem, 8vw, 7rem)", { lineHeight: "0.85" }],
        "display-section": ["clamp(3rem, 6vw, 5rem)", { lineHeight: "0.85" }],
        "display-cta": ["clamp(3rem, 6vw, 6rem)", { lineHeight: "0.85" }],
        "stat-val": ["4.5rem", { lineHeight: "1" }],
        "price-amount": ["4rem", { lineHeight: "1" }],
      },
      maxWidth: {
        "landing-container": "1280px",
      },
      borderRadius: {
        "theme-sm": "var(--theme-radius-sm)",
        "theme-md": "var(--theme-radius-md)",
        "theme-lg": "var(--theme-radius-lg)",
        "theme-xl": "var(--theme-radius-xl)",
        "theme-2xl": "var(--theme-radius-2xl)",
        "theme-full": "var(--theme-radius-full)",
      },
      boxShadow: {
        "accent-glow": "0 0 30px rgba(255, 42, 0, 0.15)",
        "accent-glow-lg": "0 0 40px rgba(255, 42, 0, 0.1)",
        "theme-subtle": "var(--theme-shadow-subtle)",
        "theme-hover": "var(--theme-shadow-hover)",
      },
      spacing: {
        "ds-1": "var(--ds-space-1)",
        "ds-2": "var(--ds-space-2)",
        "ds-3": "var(--ds-space-3)",
        "ds-4": "var(--ds-space-4)",
        "ds-6": "var(--ds-space-6)",
        "ds-8": "var(--ds-space-8)",
        "ds-12": "var(--ds-space-12)",
        "ds-16": "var(--ds-space-16)",
      },
      keyframes: {
        dash: {
          to: { strokeDashoffset: "-1000" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        dash: "dash 20s linear infinite",
        pulse: "pulse 1.5s infinite",
        marquee: "marquee 20s linear infinite",
      },
      backgroundImage: {
        "grid-demo":
          "linear-gradient(var(--hoopstats-border) 1px, transparent 1px), linear-gradient(90deg, var(--hoopstats-border) 1px, transparent 1px)",
        "radial-landing":
          "radial-gradient(circle at center, #111111 0%, transparent 70%)",
      },
      backgroundSize: {
        "grid-40": "40px 40px",
      },
      gridTemplateColumns: {
        landing: "minmax(24px, 1fr) minmax(auto, 1280px) minmax(24px, 1fr)",
      },
    },
  },
  plugins: [],
};
