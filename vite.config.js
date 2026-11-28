import { cloudArtwork } from './design-system/cloud-artwork.mjs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const base = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [
    cloudArtwork(process.env.VITE_SHOP_MEDIA_BASE),
    react(),
    tailwindcss(),
  ],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
  },
  preview: {
    // Lets a local container-based browser (host.docker.internal) reach
    // the preview server for pre-deploy validation.
    allowedHosts: ['host.docker.internal'],
  },
});
