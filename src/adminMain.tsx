import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AdminPrototype } from './AdminPrototype'
import './styles.css'
import './admin.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {__STAGING__ ? <AdminPrototype /> : <p>Entorno no disponible.</p>}
  </StrictMode>,
)
