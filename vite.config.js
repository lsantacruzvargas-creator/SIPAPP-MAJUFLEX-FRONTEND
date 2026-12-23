import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // La web pública tiene páginas en subcarpetas (/juntas-flexibles/): con rutas
  // relativas no encontrarían los assets.
  base: "/",
  plugins: [tailwindcss(), react()],
});
