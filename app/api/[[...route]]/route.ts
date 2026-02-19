import { zValidator } from '@hono/zod-validator'
import { Hono } from 'hono'
import { handle } from 'hono/vercel'
import z from 'zod'

const app = new Hono().basePath('/api')

app.get('/hello', 
  (c) => {
  return c.json({
    message: 'Hello Next.js!',
  })
})

const route = app.get(
  '/hoge',
  zValidator(
    "query",
    z.object(
    {
      hoge: z.string()
    }
    )

  ),
  (c)=>{
    return c.json(
      {
        ok: true,
        message: 'Created!',
      },

    )
  }
).post(
  '/posts',
  zValidator(
    'form',
    z.object({
      title: z.string(),
      body: z.string(),
    })
  ),
  (c) => {
    // ...
    return c.json(
      {
        ok: true,
        message: 'Created!',
      },
      201
    )
  }
)

export const GET = handle(app)
export const POST = handle(app)

export type AppType = typeof route
