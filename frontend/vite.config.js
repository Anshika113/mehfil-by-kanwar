import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Frontend calls /api/... and Vite forwards it to FastAPI, so there is no
    // hardcoded localhost:8000 anywhere in the React code.
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true,
      },
    },
  },
  build: { outDir: "dist", assetsInlineLimit: 2048 },
});
