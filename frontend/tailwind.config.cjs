module.exports = {
  darkMode: "class", // Enable dark mode using the `class` strategy
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        glass: "rgba(255,255,255,0.06)"
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(ellipse at 10% 10%, rgba(30,41,59,0.6), transparent 20%), linear-gradient(180deg, rgba(17,24,39,0.8), rgba(2,6,23,0.9))"
      }
    }
  },
  plugins: [],
};


