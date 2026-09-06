/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',            // ✅ important
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}",
  ],
  theme: { extend: {} },
  plugins: [],
};
