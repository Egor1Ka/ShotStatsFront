import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        court: {
          wood: "#d4a574",
          line: "#fff",
          key: "#e85d04",
        },
        /* Семантические цвета из конфига темы (см. globals.css) */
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
      },
      borderRadius: {
        "theme-sm": "var(--theme-radius-sm)",
        "theme-md": "var(--theme-radius-md)",
        "theme-lg": "var(--theme-radius-lg)",
        "theme-full": "var(--theme-radius-full)",
      },
    },
  },
  plugins: [],
};

export default config;
