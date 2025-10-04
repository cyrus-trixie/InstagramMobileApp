/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: This now correctly targets all files inside your 'app' folder
  // and any component files outside of it, which is standard.
  content: [
    "./app/**/*.{js,jsx,ts,tsx}", // <-- NEW: Targets all files in the 'app' folder
    "./components/**/*.{js,jsx,ts,tsx}", // Targets component files
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}