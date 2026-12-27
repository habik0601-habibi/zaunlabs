import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/** Static hosts open a folder's index.html by themselves. The dev server doesn't for files in public/, so the demos need this. */
const demoFolders = {
  name: 'demo-folders',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      req.url = req.url.replace(/^(\/work\/[\w-]+\/)(?=$|\?)/, '$1index.html')
      next()
    })
  },
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), demoFolders],
  build: { rollupOptions: { input: ['index.html', 'work/index.html'] } },
})
