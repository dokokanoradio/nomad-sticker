// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import { AstroPWAIntegration } from "@vite-pwa/astro";

// https://astro.build/config
export default defineConfig({
  site: 'https://nomad-sticker.pages.dev',

  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    AstroPWAIntegration({
      registerType: "autoUpdate",
      manifest: {
        name: "ノマドステッカーばくりっこ！",
        short_name: "ノマドステッカーばくりっこ！",
        description: "ノマドステッカーをばくりっこするときの補助アプリ！",
        theme_color: "#F08648",
        background_color: "#F08648",
        display: "standalone",
        icons: [
          { src: "android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
        ],
      },
    }),
  ]
});