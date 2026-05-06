import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { incomeRouter } from './modules/income/router.js'

const app = new Hono()
  .route("/incomes", incomeRouter)

serve({
  fetch: app.fetch,
  port: 8001
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
