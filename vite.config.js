import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        navigateFallback: undefined,
      },
      manifest: {
        name: 'Gowtham Gottimukkala | Software Engineer',
        short_name: 'Gowtham',
        description: 'Gowtham Gottimukkala’s engineering portfolio',
        theme_color: '#f7f3f8',
        background_color: '#f7f3f8',
        icons: [
          {
            src: 'portfolio-icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'portfolio-icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
});
