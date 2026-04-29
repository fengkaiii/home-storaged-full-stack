import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: '0.0.0.0', // 或者直接写 true
    port: 5174,
    proxy: {
      '/api': {
        target: 'http://192.168.78.70:8080',
        changeOrigin: true,
      }
    }
  },
  plugins: [react(), tailwindcss()],
})
