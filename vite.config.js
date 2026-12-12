import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// base './' supaya hasil build bisa dibuka dari sub-folder (mis. GitHub Pages).
// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [vue()],
})
