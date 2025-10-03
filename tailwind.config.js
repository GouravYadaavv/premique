/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        customYellow: "#edcf5d",
    customBlack:"#010101",
    customIsabelline: "#f2f0ea",
    customGray : "#a4a4a4",
    border: "#e5e7eb", // light gray (or jo bhi chahiye)
    ring: "#3b82f6", // ✅ Add this
      },
    },
  },
  plugins: [],
}
