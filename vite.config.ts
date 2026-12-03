import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// ── Dirección donde se publica la invitación ─────────────────────
// Debe coincidir con destination_dir en .github/workflows/deploy.yml.
const CARPETA = "xv-cristina";
const SITIO_URL = `https://invitalive.pe/${CARPETA}`;

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // En desarrollo se sirve desde "/"; el build (y su vista previa) desde "/xv-cristina/".
  base: command === "serve" && !isPreview ? "/" : `/${CARPETA}/`,
  plugins: [
    react(),
    tailwindcss(),
    {
      // Completa la dirección pública en las etiquetas de vista previa (WhatsApp, Facebook).
      name: "vista-previa-enlace",
      transformIndexHtml: (html) => html.split("__SITIO_URL__").join(SITIO_URL),
    },
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
}));
