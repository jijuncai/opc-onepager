import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F1419",
        paper: "#F5F1E8",
        amber: "#B86B1F",
      },
    },
  },
  plugins: [],
} satisfies Config;
