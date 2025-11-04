// In vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Forwards any request starting with /api to the backend server
      '/api': {
        target: 'http://localhost:5000', // <-- Change this to your backend's port
        changeOrigin: true,
      },
    },
  },
})