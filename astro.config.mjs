// @ts-check

import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://raffaelelungarella.dev",
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Inter",
      cssVariable: "--font-sans",
      weights: ["100 900"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
    },

    {
      provider: fontProviders.fontsource(),
      name: "Newsreader",
      cssVariable: "--font-serif",
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Georgia", "Times New Roman", "serif"],
      display: "swap",
    },

    {
      provider: fontProviders.fontsource(),
      name: "Fira Code",
      cssVariable: "--font-mono",
      weights: ["300 700"],
      subsets: ["latin"],
      fallbacks: ["monospace"],
    },
  ],
  integrations: [sitemap()],
  markdown: {
    syntaxHighlight: "shiki",
    shikiConfig: {
      theme: "css-variables",
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
