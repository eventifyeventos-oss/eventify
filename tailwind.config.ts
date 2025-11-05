import type { Config } from "tailwindcss"
import tailwindcssAnimate from "tailwindcss-animate"

/**
 * TAILWIND CSS V4 OPTIMIZED CONFIG
 *
 * Following CSS-first philosophy, most configuration
 * is now in src/styles/globals.css using @theme directive.
 * This config only contains essential v4 settings.
 */
const config: Config = {
  // Essential v4 configuration
  darkMode: "class",

  // Content paths for class detection
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],

  // No prefix for clean class names
  prefix: "",

  // Minimal theme - most config moved to CSS @theme directive
  theme: {
    // Keep minimal config for backwards compatibility
    extend: {
      // All other config moved to globals.css @theme block
    },
  },

  // Essential plugins only
  plugins: [tailwindcssAnimate],
} satisfies Config

export default config
