import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    federation({
      name: 'host',
      remotes: {
        catalog_mfe: 'http://localhost:5101/assets/remoteEntry.js',
        cart_mfe: 'http://localhost:5102/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom', 'react-redux', '@reduxjs/toolkit'],
    }),
  ],
  resolve: {
    alias: {
      shared: fileURLToPath(new URL('../shared/src', import.meta.url)),
    },
  },
  server: {
    port: 5100,
    strictPort: true,
    cors: true,
    fs: {
      allow: [fileURLToPath(new URL('..', import.meta.url))],
    },
  },
  preview: {
    port: 5100,
    strictPort: true,
    cors: true,
  },
  build: {
    target: 'esnext',
    modulePreload: false,
    cssCodeSplit: false,
  },
})
