import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Port 3000 comme dans l'enonce (create-react-app)
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },   // 3000 est deja pris (Gitea) sur ma machine
})
