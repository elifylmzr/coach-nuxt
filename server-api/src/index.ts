import { createApp } from './app.js'

// .env varsa yükle (Node 20.12+). Yoksa varsayılanlar kullanılır.
try { process.loadEnvFile() } catch { /* .env yok */ }

const port = Number(process.env.API_PORT ?? 3001)
createApp().listen(port, () => console.log(`Catalog API → http://localhost:${port}/api`))
