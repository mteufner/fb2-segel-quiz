import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
// base wird für GitHub Pages gesetzt – Repository-Name hier anpassen
// z. B. base: '/segeln-lernkarten/' wenn das Repo so heißt
export default defineConfig({
  plugins: [vue()],
  base: '/fb2-segel-quiz/',
})
