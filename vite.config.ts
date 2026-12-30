import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The Cloudflare plugin builds the Worker and the static assets for the
// Cloudflare deploy. The Vercel build (`vite build --mode vercel`) skips it
// and writes a plain static site to dist/, served by Vercel with the API
// function in api/.
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), ...(mode === 'vercel' ? [] : [cloudflare()])],
  build: mode === 'vercel' ? { outDir: 'dist', emptyOutDir: true } : undefined,
  server: { port: 5368, strictPort: false },
}))
