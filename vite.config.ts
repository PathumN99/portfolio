import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// GitHub Pages serves from https://<user>.github.io/<repo>/
// In production use repo base; in dev use "/" for simpler localhost URLs.
const base =
  process.env.VITE_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/portfolio/" : "/");

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    strictPort: false,
  },
});
