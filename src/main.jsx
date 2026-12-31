import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { metaFor } from './lib/meta'
import './styles/index.css'

const base = import.meta.env.BASE_URL
const root = document.getElementById('root')
const app = <BrowserRouter basename={base}><App /></BrowserRouter>

// Built pages arrive with their HTML rendered. Hydrate only if it belongs to this address:
// some hosts answer unknown addresses with the homepage.
const here = metaFor(`/${location.pathname.slice(base.length)}`).path ?? '/404'
if (root.dataset.route === here) hydrateRoot(root, app)
else {
  root.textContent = ''
  createRoot(root).render(app)
}
