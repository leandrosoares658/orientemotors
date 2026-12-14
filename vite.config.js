import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Duas páginas: a home (index.html) e o inventário completo (estoque.html).
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        estoque: 'estoque.html',
      },
    },
  },
})
