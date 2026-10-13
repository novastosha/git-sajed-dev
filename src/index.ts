import { Hono } from 'hono'
import { type Env } from './types'

const app = new Hono<{ Bindings: Env }>()

app.get('/', async (c) => {
  return c.redirect('https://github.com/sjdms', 302)
})

app.get('/:repo' , async (c) => {
  const repo = c.req.param('repo')
  if (!repo) {
    return c.text('Repository name is required', 400)
  }
  const redirectUrl = `https://github.com/sjdms/${repo}`

  return c.redirect(redirectUrl, 302)
})

export default {
  fetch: app.fetch,
}
