import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
export { routes, metaFor } from './lib/meta'
export { site } from './data/site'

export const render = (path) =>
  renderToString(<StaticRouter basename={import.meta.env.BASE_URL} location={import.meta.env.BASE_URL.replace(/\/$/, '') + path}><App /></StaticRouter>)
