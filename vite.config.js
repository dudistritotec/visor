import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' hace que funcione en https://<usuario>.github.io/<repo>/ sin configurar nada más
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { chunkSizeWarningLimit: 2000 }
});
