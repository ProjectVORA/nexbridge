import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    // Allow ngrok tunnels (a leading dot matches any subdomain, so new tunnel URLs work too).
    allowedHosts: ['.ngrok-free.dev', '.ngrok-free.app'],
  },
})