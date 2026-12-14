import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' keeps the static export portable: it works on GitHub Pages
// project sites (/start-junior/), custom domains and local preview alike.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173 },
  preview: { port: 4173 },
})
