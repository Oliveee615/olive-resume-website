/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171717",
        paper: "#F7F3EA",
        mist: "#E8E8E2",
        olive: "#6F7C4D",
        moss: "#46542F",
        ash: "#72746E",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(23, 23, 23, 0.10)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "PingFang SC",
          "Microsoft YaHei",
          "Arial",
          "sans-serif",
        ],
      },
      keyframes: {
        floatIn: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        floatIn: "floatIn 700ms ease both",
      },
    },
  },
  plugins: [],
};
