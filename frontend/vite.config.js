// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import tailwindcss from '@tailwindcss/vite'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(),tailwindcss()],
//    server: {
//       '/api': {
//               target: 'http://localhost:8080',
//               changeOrigin: true,
//               secure: false,
//             }
//     }
// })








import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_API_BASE_URL, // ✅ uses .env value
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
