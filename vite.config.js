import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./", // le site marche aussi s'il est mis dans un sous-dossier
});
