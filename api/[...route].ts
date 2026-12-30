import { getRequestListener } from '@hono/node-server'

import { app } from '../src/server/app'

// Vercel Function for every /api/* route on the Node.js runtime.
// The catch-all file name keeps the full /api/... path, which the shared
// Hono app in src/server/app.ts expects.
export default getRequestListener(app.fetch)
