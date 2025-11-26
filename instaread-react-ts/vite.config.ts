import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../instareadv2/assets/dist',
    sourcemap: false,
    rollupOptions: {
      input: './src/main.tsx',
      output: {
        format: 'iife',
        name: 'InstareadApp',
        entryFileNames: 'js/main.js',
        chunkFileNames: 'js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.css')) {
            return 'css/main.css'
          }
          return 'assets/[name][extname]'
        }
      }
    }
  }
})
