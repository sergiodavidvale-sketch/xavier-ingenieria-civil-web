import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import brandLogo from '../docs/product/references/FRACXA_logo_referencia_WEB040.png'
import { BudgetSimulator } from './BudgetSimulator'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="budget-page">
      <header className="budget-page-header">
        <div className="container budget-page-header__inner">
          <a href="../" className="brand" aria-label="FRACXA Ingeniería Civil, inicio">
            <img className="brand-mark" src={brandLogo} width="2172" height="724" alt="FRACXA Ingeniería Civil" />
          </a>
          <nav aria-label="Navegación del portal" className="budget-page-nav">
            <a href="../#inicio">Inicio</a>
            <a href="../#servicios">Servicios</a>
            <a href="../#proyectos">Proyectos</a>
            <a href="../#nosotros">Nosotros</a>
            <a href="../#contacto">Contacto</a>
          </nav>
          <a className="budget-page-return" href="../">← Volver al portal</a>
        </div>
      </header>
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
