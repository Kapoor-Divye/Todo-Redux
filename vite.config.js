import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/Todo-Redux/',
  plugins: [
    tailwindcss(),
  ],
})
