import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import type { Plugin } from 'vite'

// Em produção a Vercel serve /api/channel. No `npm run dev` este plugin faz o mesmo,
// lendo YOUTUBE_API_KEY do arquivo .env.local.
function devApi(): Plugin {
  return {
    name: 'dev-api-channel',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '')
      if (env.YOUTUBE_API_KEY) process.env.YOUTUBE_API_KEY = env.YOUTUBE_API_KEY

      server.middlewares.use('/api/channel', async (req, res) => {
        try {
          const module = await server.ssrLoadModule('/api/channel.ts')
          const search = new URL(req.url ?? '/', 'http://localhost').search
          const response: Response = await module.GET(
            new Request(`http://localhost/api/channel${search}`),
          )
          res.statusCode = response.status
          response.headers.forEach((value, name) => res.setHeader(name, value))
          res.end(await response.text())
        } catch {
          res.statusCode = 500
          res.end(JSON.stringify({ error: 'Dev API failed' }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), devApi()],
})
