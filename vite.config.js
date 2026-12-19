import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild
    ? { copyPublicDir: false }
    : {
        rollupOptions: {
          input: { es: resolve('index.html'), en: resolve('en/index.html') },
          output: {
            manualChunks(id) {
              if (id.includes('node_modules/three/')) return 'three'
            },
          },
        },
      },
}))
