import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import https from 'node:https'
import dns from 'node:dns'

dns.setServers(['8.8.8.8', '1.1.1.1'])

const tmdbAgent = new https.Agent({
  lookup: (hostname, options, callback) => {
    if (typeof options === 'function') {
      callback = options
      options = {}
    }
    dns.resolve4(hostname, (err, addresses) => {
      if (err) return callback(err)
      if (options && options.all) {
        return callback(null, [{ address: addresses[0], family: 4 }])
      }
      return callback(null, addresses[0], 4)
    })
  }
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://api.themoviedb.org/3',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        agent: tmdbAgent,
        secure: true
      }
    }
  }
})

