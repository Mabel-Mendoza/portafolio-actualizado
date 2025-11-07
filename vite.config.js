import { defineConfig } from "vite";

export default defineConfig({
  base: "./", // Importante para GitHub Pages
  css: {
    preprocessorOptions: {
      less: {},
    },
  },
  build: {
    minify: "esbuild",
    cssMinify: true,
  },
});
