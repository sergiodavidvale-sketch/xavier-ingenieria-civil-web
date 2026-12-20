import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteHeader } from './SiteHeader'
import { BudgetSimulator } from './BudgetSimulator'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="budget-page">
      <SiteHeader page="budget" />
      <main>
        {__STAGING__ ? <BudgetSimulator /> : <div className="container"><p>Simulador no disponible.</p><a href="../">Volver al portal</a></div>}
      </main>
      <footer className="budget-page-footer">
        <div className="container">
          <span>© {new Date().getFullYear()} FRACXA Ingeniería Civil</span>
          <span>Entorno de prueba · Contacto deshabilitado</span>
        </div>
      </footer>
    </div>
  </StrictMode>,
)
