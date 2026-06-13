import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '../../', '')
  const webPort = Number(env.WEB_PORT) || 8999
  const serverPort = Number(env.SERVER_PORT) || 9000

  return {
    plugins: [vue()],
    server: {
      port: webPort,
      proxy: {
        '/api': `http://localhost:${serverPort}`
      }
    }
  }
})
