import { handle } from '@hono/vercel'

import { app } from '../src/server/app'

// Vercel Function for every /api route. `vercel.json` rewrites /api/* here
// and sets the Node.js runtime for this file.
export default handle(app)
