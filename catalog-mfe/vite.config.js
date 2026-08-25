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
      name: 'catalog_mfe',
      filename: 'remoteEntry.js',
      exposes: {
        './CatalogApp': './src/App.jsx',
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
    port: 5101,
    strictPort: true,
    cors: true,
    fs: {
      allow: [fileURLToPath(new URL('..', import.meta.url))],
    },
  },
  preview: {
    port: 5101,
    strictPort: true,
    cors: true,
  },
  build: {
    target: 'esnext',
    modulePreload: false,
    cssCodeSplit: false,
  },
})
