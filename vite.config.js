import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Configuración limpia: Eliminamos los Custom Elements de Lottie para evitar conflictos
export default defineConfig({
  plugins: [vue()]
})