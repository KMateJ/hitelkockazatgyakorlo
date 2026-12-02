import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' → relatív útvonalak, így GitHub Pages-en bármilyen repó-néven működik
export default defineConfig({
  base: './',
  plugins: [react()],
})
