// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,          // same as '0.0.0.0' — bind to all interfaces
    port: 5173,          // choose a port you’ve opened in the Security Group
    strictPort: true,    // fail instead of auto-picking another port
  },
  preview: {
    host: true,          // if you use `npm run preview`
    port: 4173,
    strictPort: true,
  },
})
