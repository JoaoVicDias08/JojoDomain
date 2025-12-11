import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: "/JojoDomain/", // ESSENCIAL PARA GITHUB PAGES
})
