import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RemotePortfolio } from './RemotePortfolio'
import './styles.css'
import './admin.css'
import './projects.css'
createRoot(document.getElementById('root')!).render(<StrictMode><RemotePortfolio/></StrictMode>)
