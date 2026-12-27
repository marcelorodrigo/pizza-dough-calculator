import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sirv from 'sirv'

const root = fileURLToPath(new URL('../.output/public/', import.meta.url))
const notFoundFile = join(root, '404.html')
const host = process.env.HOST || 'localhost'
const port = 4173
const serveStatic = sirv(root, { ignores: ['^/_nuxt/'] })

/** Streams a file with an explicit status and content type. */
function sendFile(res, file, status, contentType) {
  res.statusCode = status
  res.setHeader('Content-Type', contentType)
  createReadStream(file).pipe(res)
}

const server = createServer((req, res) => {
  serveStatic(req, res, () => {
    const { pathname } = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`)
    const isAsset = pathname.startsWith('/_nuxt/') || extname(pathname) !== ''

    if (isAsset) {
      res.statusCode = 404
      res.end('Not found')
      return
    }

    const relative = pathname.replace(/^\/+|\/+$/g, '')
    const segments = relative ? relative.split('/') : []
    if (!segments.includes('..')) {
      const routeFile = join(root, relative, 'index.html')
      if (existsSync(routeFile) && statSync(routeFile).isFile()) {
        sendFile(res, routeFile, 200, 'text/html; charset=utf-8')
        return
      }
    }

    if (existsSync(notFoundFile)) {
      sendFile(res, notFoundFile, 404, 'text/html; charset=utf-8')
      return
    }

    res.statusCode = 404
    res.end('Not found')
  })
})

server.listen(port, host, () => {
  console.log(`Previewing .output/public at http://${host}:${port}`)
})
