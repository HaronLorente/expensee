export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      colors: {
        background: {
          base: "#09090b",
          surface: "#121214",
          sidebar: "#09090b",
          "sidebar-item-active": "#18181b",
        },
        foreground: {
          primary: "#fafafa",
          secondary: "#f4f4f5",
          muted: "#a1a1aa",
          subtle: "#71717a",
        },
        border: {
          default: "#27272a",
          focus: "#3f3f46",
        },
        brand: {
          primary: "#3b82f6",
          accent: "#ca8a04",
        },
        status: {
          high: {
            bg: "rgb(239 68 68 / 0.15)",
            text: "#f87171",
            border: "rgb(239 68 68 / 0.2)",
          },
          medium: {
            bg: "rgb(234 179 8 / 0.15)",
            text: "#eab308",
            border: "rgb(234 179 8 / 0.2)",
          },
          low: {
            bg: "rgb(16 185 129 / 0.15)",
            text: "#34d399",
            border: "rgb(16 185 129 / 0.2)",
          },
        },
      },
      borderRadius: {
        button: "0.375rem",
        card: "0.375rem",
        badge: "9999px",
      },
    },
  },
  plugins: [],
};