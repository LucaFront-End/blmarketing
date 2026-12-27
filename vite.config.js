import { defineConfig } from 'vite'
import { toolMeta } from './src/tools/metadata.js'
import { adDistricts } from './src/pages/adDistricts.js'
import { studySummary } from './src/pages/studySummary.js'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    {
      name: 'bl-route-metadata',
      apply: 'build',
      transform(_, id) {
        // Don't ship spreadsheet rows or calculation code to home page visitors.
        if (id.endsWith('/src/tools/metadata.js')) return 'export const toolMeta=' + JSON.stringify(toolMeta)
        if (id.endsWith('/src/pages/adDistricts.js')) return 'export const adDistricts=' + JSON.stringify(adDistricts)
        if (id.endsWith('/src/pages/studySummary.js')) return 'export const studySummary=' + JSON.stringify(studySummary)
      },
    },
  ],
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
