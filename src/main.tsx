import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { loadPage } from './sitePages'
import { sitePaths } from './siteLinks'

const root = document.getElementById('root')!
const pathname = root.dataset.page ?? window.location.pathname
const year = root.dataset.year ? Number(root.dataset.year) : new Date().getFullYear()

void loadPage(pathname, year).then((page) => {
  if (!page) {
    window.location.replace(sitePaths.home)
    return
  }
  const app = <StrictMode>{page.content}</StrictMode>
  if (root.dataset.page) {
    hydrateRoot(root, app)
  } else {
    createRoot(root).render(app)
  }
})
