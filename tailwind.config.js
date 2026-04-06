/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "on-tertiary-container": "#254188",
        "tertiary": "#bfcdff",
        "surface-container": "#201f1f",
        "on-secondary-fixed-variant": "#004493",
        "on-tertiary-fixed": "#00174b",
        "on-tertiary": "#082b72",
        "secondary-fixed": "#d8e2ff",
        "surface-container-lowest": "#0e0e0e",
        "secondary-fixed-dim": "#adc7ff",
        "on-primary": "#3c2f00",
        "primary-fixed": "#ffe088",
        "inverse-surface": "#e5e2e1",
        "surface-container-high": "#2a2a2a",
        "outline-variant": "#4d4635",
        "surface": "#131313",
        "inverse-primary": "#735c00",
        "inverse-on-surface": "#313030",
        "primary-container": "#d4af37",
        "on-surface-variant": "#d0c5af",
        "secondary-container": "#4a8eff",
        "tertiary-container": "#97b0ff",
        "tertiary-fixed": "#dbe1ff",
        "on-secondary-container": "#00285b",
        "primary": "#f2ca50",
        "surface-container-highest": "#353534",
        "on-error": "#690005",
        "on-secondary": "#002e68",
        "background": "#131313",
        "surface-bright": "#393939",
        "on-surface": "#e5e2e1",
        "tertiary-fixed-dim": "#b4c5ff",
        "surface-dim": "#131313",
        "surface-tint": "#e9c349",
        "outline": "#99907c",
        "on-primary-fixed": "#241a00",
        "error-container": "#93000a",
        "surface-variant": "#353534",
        "on-background": "#e5e2e1",
        "on-primary-fixed-variant": "#574500",
        "on-primary-container": "#554300",
        "surface-container-low": "#1c1b1b",
        "error": "#ffb4ab",
        "on-tertiary-fixed-variant": "#27438a",
        "on-error-container": "#ffdad6",
        "on-secondary-fixed": "#001a41",
        "secondary": "#adc7ff",
        "primary-fixed-dim": "#e9c349"
      },
      fontFamily: {
        "headline": ["Noto Serif", "serif"],
        "body": ["Manrope", "sans-serif"],
        "label": ["Manrope", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      animation: {
        "fade-in": "fadeIn 1.2s ease-out forwards",
        "slide-up": "slideUp 0.8s ease-out forwards",
        "scale-in": "scaleIn 0.6s ease-out forwards"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" }
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
