import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// El build genera un único HTML autocontenido (dist/index.html),
// fácil de previsualizar y compartir sin servidor.
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
});
