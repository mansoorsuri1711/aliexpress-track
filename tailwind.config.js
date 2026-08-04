/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#E62E04",
          dark: "#C42803",
          soft: "#FFF0EB",
        },
        teal: {
          950: "#063A42",
          900: "#0A5C66",
          800: "#0C6B76",
          700: "#0E7A86",
          600: "#1194A3",
          500: "#14A3B0",
          100: "#E6F7F9",
        },
        coral: {
          DEFAULT: "#E07A5F",
          dark: "#C96A52",
        },
        ink: {
          DEFAULT: "#0F172A",
          soft: "#334155",
          mute: "#64748B",
        },
        paper: {
          DEFAULT: "#F7FAFB",
          card: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(10, 92, 102, 0.25)",
        lift: "0 18px 50px -18px rgba(15, 23, 42, 0.28)",
      },
    },
  },
  plugins: [],
};
