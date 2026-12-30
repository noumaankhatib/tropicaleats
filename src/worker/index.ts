import { app } from '../server/app'

// The Cloudflare Worker in front of the shop. The API routes live in
// src/server/app.ts; here every other request is answered with the static
// site from the ASSETS binding.
app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
