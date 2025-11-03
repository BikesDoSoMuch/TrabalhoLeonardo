import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configuração do Vite com suporte a React e TypeScript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true, // abre o navegador automaticamente
  },
});

