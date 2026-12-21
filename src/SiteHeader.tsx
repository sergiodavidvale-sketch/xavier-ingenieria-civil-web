import { useEffect, useRef, useState } from 'react'
import brandLogo from '../docs/product/references/FRACXA_logo_referencia_WEB040.png'

type PortalPage = 'home' | 'budget' | 'projects'

// Catálogo de navegación compartido. Cada módulo se habilita aquí, no por página.
const portalModules = [
  { label: 'Inicio', section: 'inicio' },
  ...(__STAGING__ ? [{ label: 'Simulador de presupuesto', section: 'simulador' } as const] : []),
  { label: 'Servicios', section: 'servicios' },
  { label: 'Proyectos', section: 'proyectos' },
  { label: 'Nosotros', section: 'nosotros' },
  { label: 'Contacto', section: 'contacto' },
] as const

const compactQuery = __STAGING__ ? '(max-width: 1240px)' : '(max-width: 760px)'

export function BrandMark() {
  return <img className="brand-mark" src={brandLogo} width="2172" height="724" alt="" />
}

export function SiteHeader({ page = 'home' }: { page?: PortalPage }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [compact, setCompact] = useState(() => window.matchMedia(compactQuery).matches)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const navigationRef = useRef<HTMLElement>(null)
  const homePrefix = page === 'home' ? '' : '../'

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  useEffect(() => {
    const media = window.matchMedia(compactQuery)
    const update = () => {
      setCompact(media.matches)
      if (!media.matches) setMenuOpen(false)
    }
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!menuOpen || !compact) return

    const previousOverflow = document.body.style.overflow
    const main = document.querySelector('main')
    const footer = document.querySelector('footer')
    document.body.style.overflow = 'hidden'
    main?.setAttribute('inert', '')
    footer?.setAttribute('inert', '')
    navigationRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      window.requestAnimationFrame(() => menuToggleRef.current?.focus())
    }
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen, compact])

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}${compact ? ' site-header--compact' : ''}`}>
      <a className="brand" href={`${homePrefix}#inicio`} aria-label="FRACXA Ingeniería Civil, inicio" onClick={() => setMenuOpen(false)}>
        <BrandMark />
      </a>
      <button
        ref={menuToggleRef}
        className={`menu-toggle${menuOpen && compact ? ' menu-toggle--open' : ''}`}
        type="button"
        aria-expanded={menuOpen && compact}
        aria-controls="main-navigation"
        aria-label={menuOpen && compact ? 'Cerrar navegación' : 'Abrir navegación'}
        onClick={() => setMenuOpen(current => !current)}
      >
        <span className="menu-toggle__line" />
        <span className="menu-toggle__line" />
      </button>
      <nav ref={navigationRef} id="main-navigation" aria-label="Navegación principal" className={`nav${menuOpen && compact ? ' nav--open' : ''}`}>
        {portalModules.map(module => {
          const budget = module.section === 'simulador'
          const projects = __STAGING__ && module.section === 'proyectos'
          const current = (budget && page === 'budget') || (projects && page === 'projects')
          const href = budget ? (current ? '#simulador' : '/presupuestos/') : projects ? '/proyectos/' : `${homePrefix}#${module.section}`
          return <a key={module.section} href={href} aria-current={current ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{module.label}</a>
        })}
      </nav>
    </header>
  )
}

