import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Pretendard Variable",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        // 따뜻한 톤 팔레트
        ink: { DEFAULT: "#2b211c", dark: "#f6ede6" },
        cocoa: { DEFAULT: "#6b5a50", dark: "#cbbbaf" },
        clay: { DEFAULT: "#c0683a", dark: "#efae86" },
      },
    },
  },
  plugins: [],
};

export default config;
