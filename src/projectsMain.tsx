import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ProjectPortfolio } from './ProjectPortfolio'
import './styles.css'
import './projects.css'

createRoot(document.getElementById('root')!).render(<StrictMode>{__STAGING__?<ProjectPortfolio/>:<p>Entorno no disponible.</p>}</StrictMode>)
