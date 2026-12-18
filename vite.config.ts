import { existsSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const previewDirectoryRedirect: Plugin = {
  name: 'preview-directory-redirect',
  configurePreviewServer(server) {
    const outDir = resolve(server.config.root, server.config.build.outDir)
    server.middlewares.use((request, response, next) => {
      if (request.method !== 'GET' && request.method !== 'HEAD') return next()
      const { pathname, search } = new URL(request.url ?? '/', 'http://localhost')
      const index = resolve(outDir, `.${pathname}`, 'index.html')
      if (pathname.endsWith('/') || !index.startsWith(outDir + sep) || !existsSync(index)) return next()
      response.writeHead(308, { Location: `${pathname}/${search}` }).end()
    })
  },
}

export default defineConfig(({ isPreview }) => ({
  plugins: [react(), previewDirectoryRedirect],
  base: '/',
  appType: isPreview ? 'mpa' : 'spa',
}))
