import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    visualizer({
      open: true,
      filename: 'dist/stats.html',
      gzipSize: true,
      brotliSize: true,
    }),
  ],

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // React ecosystem
          if (
            id.includes('react') ||
            id.includes('react-dom') ||
            id.includes('react-router-dom')
          ) {
            return 'react-vendor'
          }

          // Redux
          if (
            id.includes('@reduxjs/toolkit') ||
            id.includes('react-redux')
          ) {
            return 'redux-vendor'
          }

          // Firebase
          if (id.includes('firebase')) {
            return 'firebase-vendor'
          }

          // Charts
          if (id.includes('recharts')) {
            return 'charts-vendor'
          }

          // Icons
          if (id.includes('react-icons')) {
            return 'icons-vendor'
          }
        },
      },
    },
  },
})