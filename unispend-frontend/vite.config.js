import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // AJOUTE CECI

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
