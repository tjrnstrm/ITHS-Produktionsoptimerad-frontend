import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    minify: false,
    cssMinify: false,
    cssCodeSplit: false,
    assetsInlineLimit: 0,
  },
})
