import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // Simula un navegador
    globals: true,         // Nos deja usar 'describe', 'test', 'expect' sin importarlos siempre
    setupFiles: './src/setupTests.js', // Archivo de configuración previa
  }

})
