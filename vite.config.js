import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // GitHub Pages는 https://<계정>.github.io/amehagae/ 하위 경로에 올라가므로 상대 경로 사용
  base: './',
  plugins: [react(), tailwindcss()],
})
