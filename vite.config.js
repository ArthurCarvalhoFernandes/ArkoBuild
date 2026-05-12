import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Redireciona qualquer rota de volta ao index.html
    // necessário para o React Router funcionar no refresh
    historyApiFallback: true,
  },
})
