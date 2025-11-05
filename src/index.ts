import { Hono } from 'hono'
import { type Env } from './types'

const app = new Hono<{ Bindings: Env }>()

app.get('/:repo' , async (c) => {
  const repo = c.req.param('repo')
  if (!repo) {
    return c.text('Repository name is required', 400)
  }
  const redirectUrl = `https://github.com/novastosha/${repo}`

  return c.redirect(redirectUrl, 302)
})

export default {
  fetch: app.fetch,
}
