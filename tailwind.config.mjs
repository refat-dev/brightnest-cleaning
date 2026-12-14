/** Brightnest tokens — sky blue CTA, deep navy sections, lemon stats (UClean palette direction, original values). */
export default {
  content: ["./src/**/*.{astro,html,js,ts}"],
  theme: {
    container: { center: true, padding: "1.25rem", screens: { "2xl": "1240px" } },
    extend: {
      colors: { sky: { DEFAULT: "#3BA9F5", dark: "#1E8FE0", soft: "#E8F5FE" }, navy: { DEFAULT: "#13307A", deep: "#0C2160" }, lemon: "#FFE24A", mint: "#7FE3D2", ink: "#16203A" },
      fontFamily: { head: ['"Quicksand"', "sans-serif"], body: ['"Open Sans"', "sans-serif"] },
      borderRadius: { "4xl": "2rem" },
    },
  },
};
