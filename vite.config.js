import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // allow using @/ as an alias to the src directory
      '@': resolve(__dirname, 'src')
    }
  }
})
