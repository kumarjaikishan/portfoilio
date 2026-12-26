import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { compression } from 'vite-plugin-compression2'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    compression({
      algorithms: ['gzip'],
      deleteOriginalAssets: false,
    }),
  ],
  server: {
    allowedHosts: true, // or ['local.battlefiesta.in', '.battlefiesta.in']
  },
})
