import { useEffect, useRef, useState, type ReactNode } from 'react'
import brandLogo from '../docs/product/references/FRACXA_logo_referencia_WEB040.png'
import survey from './assets/fracxa/topografia.webp'
import planning from './assets/fracxa/planeacion.webp'
import hall from './assets/fracxa/nave.webp'
import street from './assets/fracxa/calle.webp'
import supervision from './assets/fracxa/supervision.webp'
import drawing from './assets/fracxa/plano.webp'
import model from './assets/fracxa/modelo.webp'
import construction from './assets/fracxa/ejecucion.webp'
import { siteConfig } from './siteConfig'
import { BudgetSimulator } from './BudgetSimulator'

const navItems = [
  ['Inicio', 'inicio'],
  ['Servicios', 'servicios'],
  ['Proyectos', 'proyectos'],
  ['Nosotros', 'nosotros'],
  ['Contacto', 'contacto'],
] as const

const services = [
  {
    number: '01',
    title: 'Proyectos',
    copy: 'Planeación, desarrollo técnico, presupuestos, cuantificación, documentación y visualización.',
    photo: planning,
    icon: <DraftingIcon />,
  },
  {
    number: '02',
    title: 'Supervisión',
    copy: 'Seguimiento técnico, control de avance, calidad, coordinación y verificación en obra.',
    photo: supervision,
    icon: <SurveyIcon />,
  },
  {
    number: '03',
    title: 'Construcción',
    copy: 'Ejecución de obra civil, adecuaciones e infraestructura con control constructivo.',
    photo: hall,
    icon: <BuildIcon />,
  },
] as const

const heroScenes = [
  { src: survey, alt: 'Escena conceptual: levantamiento con estación total' },
  { src: planning, alt: 'Escena conceptual: revisión de planos y maqueta' },
  { src: hall, alt: 'Escena conceptual: montaje de una nave de acero' },
  { src: street, alt: 'Escena conceptual: pavimentación y drenaje de una calle' },
] as const

const technicalCapabilities = [
  ['Renderizados y previsualización', 'Anticipar espacios, materiales y criterios de diseño.', <RenderCapabilityIcon />],
  ['Levantamientos topográficos', 'Leer el sitio y documentar sus condiciones de partida.', <TopographyCapabilityIcon />],
  ['Presupuestos y cuantificación', 'Ordenar alcances, conceptos y cantidades del proyecto.', <BudgetCapabilityIcon />],
  ['Planeación y documentación técnica', 'Dar estructura a decisiones, entregables y etapas.', <DocumentationCapabilityIcon />],
] as const

const differentiators = [
  ['01', 'Planeación', 'Definir el rumbo antes de iniciar.'],
  ['02', 'Precisión', 'Cuidar cada decisión técnica.'],
  ['03', 'Control', 'Dar seguimiento a lo que importa.'],
  ['04', 'Ejecución', 'Convertir el proyecto en resultados.'],
] as const

const featuredProjects = [
  {
    number: '01',
    category: 'Obra civil industrial',
    title: 'Nave industrial de acero',
    scope: 'Planeación técnica · estructura · ejecución civil',
    variant: 'project-card--featured',
    photo: hall,
  },
  {
    number: '02',
    category: 'Adecuación / supervisión',
    title: 'Remodelación de vivienda',
    scope: 'Revisión · coordinación · seguimiento',
    variant: 'project-card--supervision',
    photo: supervision,
  },
  {
    number: '03',
    category: 'Infraestructura civil',
    title: 'Pavimentación y drenaje urbano',
    scope: 'Criterios técnicos · geometría · integración',
    variant: 'project-card--infrastructure',
    photo: street,
  },
] as const

const conceptStages = [
  {
    number: '01',
    title: 'Conceptualización',
    copy: 'Levantamiento, alcance, criterios técnicos y planeación.',
    label: 'Plano',
    photo: drawing,
  },
  {
    number: '02',
    title: 'Visualización',
    copy: 'Modelado, renderizado, cuantificación y representación.',
    label: 'Render',
    photo: model,
  },
  {
    number: '03',
    title: 'Ejecución',
    copy: 'Construcción, supervisión y seguimiento.',
    label: 'Obra',
    photo: construction,
  },
] as const

const process = [
  ['Evaluamos', 'Entendemos el alcance y las condiciones.'],
  ['Planeamos', 'Trazamos una ruta técnica y operativa.'],
  ['Ejecutamos', 'Coordinamos recursos, tiempos y actividades.'],
  ['Supervisamos', 'Verificamos avance, calidad y cumplimiento.'],
  ['Entregamos', 'Cerramos con orden y trazabilidad.'],
] as const

function App() {
  const noticeRef = useRef<HTMLDetailsElement>(null)
  function openNotice() {
    if (noticeRef.current) noticeRef.current.open = true
  }
  useEffect(() => {
    const followNoticeHash = () => {
      if (window.location.hash !== '#aviso-de-privacidad') return
      openNotice()
      const summary = noticeRef.current?.querySelector('summary')
      summary?.focus({ preventScroll: true })
      summary?.scrollIntoView()
    }
    followNoticeHash()
    window.addEventListener('hashchange', followNoticeHash)
    return () => window.removeEventListener('hashchange', followNoticeHash)
  }, [])
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [paused, setPaused] = useState(false)
  const [heroSequenceEnabled, setHeroSequenceEnabled] = useState(false)
  const [heroAssetsReady, setHeroAssetsReady] = useState(false)
  const [activeHeroScene, setActiveHeroScene] = useState(0)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const navigationRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  useEffect(() => {
    const sequenceQuery = window.matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)')
    const updateSequence = () => {
      setHeroSequenceEnabled(sequenceQuery.matches)
      if (!sequenceQuery.matches) {
        setActiveHeroScene(0)
        setHeroAssetsReady(false)
      }
    }
    updateSequence()
    sequenceQuery.addEventListener('change', updateSequence)
    return () => sequenceQuery.removeEventListener('change', updateSequence)
  }, [])

  useEffect(() => {
    if (!heroSequenceEnabled || paused) return

    const preloadTimer = window.setTimeout(() => setHeroAssetsReady(true), 900)
    const sequenceTimer = window.setInterval(() => {
      setActiveHeroScene((current) => (current + 1) % heroScenes.length)
    }, 5200)

    return () => {
      window.clearTimeout(preloadTimer)
      window.clearInterval(sequenceTimer)
    }
  }, [heroSequenceEnabled, paused])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    const main = document.querySelector('main')
    const footer = document.querySelector('footer')
    const desktopQuery = window.matchMedia('(min-width: 761px)')

    document.body.style.overflow = 'hidden'
    main?.setAttribute('inert', '')
    footer?.setAttribute('inert', '')
    navigationRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()

    const closeMenu = () => setMenuOpen(false)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      closeMenu()
      window.requestAnimationFrame(() => menuToggleRef.current?.focus())
    }
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu()
    }

    document.addEventListener('keydown', handleKeyDown)
    desktopQuery.addEventListener('change', handleViewportChange)

    return () => {
      document.body.style.overflow = previousOverflow
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
      document.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', handleViewportChange)
    }
  }, [menuOpen])

  return (
    <>
      <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
        <a className="brand" href="#inicio" aria-label="FRACXA Ingeniería Civil, inicio">
          <BrandMark />
        </a>

        <button
          ref={menuToggleRef}
          className={`menu-toggle${menuOpen ? ' menu-toggle--open' : ''}`}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? 'Cerrar navegación' : 'Abrir navegación'}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span className="menu-toggle__line" />
          <span className="menu-toggle__line" />
        </button>

        <nav ref={navigationRef} id="main-navigation" className={`nav${menuOpen ? ' nav--open' : ''}`}>
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero__media" role="img" aria-label={heroScenes[activeHeroScene].alt} aria-live="off">
            {heroScenes.map((scene, index) => (
              (index === 0 || (heroSequenceEnabled && heroAssetsReady)) && (
                <img
                  className={`hero__scene hero__scene--${index + 1}${activeHeroScene === index ? ' hero__scene--active' : ''}`}
                  src={scene.src}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  key={scene.src}
                />
              )
            ))}
          </div>
          <div className="hero__veil" />
          <div className="technical-grid" />
          <div className="container hero__content">
            <p className="eyebrow">{__STAGING__ ? 'FRACXA / Sitio de prueba' : 'FRACXA / Ingeniería civil'}</p>
            <h1>Del terreno<br />a la <em>construcción.</em></h1>
            <p className="hero__descriptor">Soluciones integrales de ingeniería civil. Proyectos, supervisión y construcción con precisión técnica.</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#servicios">Conocer servicios <ArrowIcon /></a>
              {__STAGING__ ? (
                <a className="button button--ghost" href="#simulador">Simular presupuesto <ArrowIcon /></a>
              ) : (
                <a className="button button--ghost" href="#proyectos">Ver proyectos</a>
              )}
            </div>
          </div>
          <div className="hero__index"><span>Imagen conceptual · {String(activeHeroScene + 1).padStart(2, '0')} / 04</span>{heroSequenceEnabled && <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Reanudar' : 'Pausar'}</button>}</div>
        </section>

        <section className="services section" id="servicios">
          <div className="container">
            <SectionHeading
              kicker="Lo que hacemos"
              title={<>Ingeniería que conecta<br /><span>visión y ejecución.</span></>}
              copy="Tres servicios para definir el proyecto, verificar la obra y ejecutar la construcción. Imágenes conceptuales."
            />
            <div className="services__grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <img className="service-photo" src={service.photo} alt={`Escena conceptual de ${service.title.toLowerCase()}`} loading="lazy" />
                  <div className="service-card__top"><span>{service.number}</span>{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                  <div className="service-card__line" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {__STAGING__ && <BudgetSimulator />}

        <section className="projects section" id="proyectos">
          <div className="container">
            <SectionHeading
              kicker="Proyectos demostrativos"
              title={<>Ideas técnicas que toman<br /><span>forma y dirección.</span></>}
              copy="Escenarios conceptuales. Sectores de aplicación: industrial, comercial, residencial, edificación, urbanización, infraestructura y remodelaciones."
            />
            <div className="projects__editorial">
              {featuredProjects.map((project) => (
                <article className={`project-card ${project.variant}`} key={project.title}>
                  <div className="project-card__visual" aria-hidden="true">
                    <img src={project.photo} alt="" loading="lazy" decoding="async" />
                    <span className="project-card__index">{project.number}</span>
                    <span className="demo-label">Proyecto demostrativo</span>
                  </div>
                  <div className="project-card__body">
                    <p>{project.category}</p>
                    <h3>{project.title}</h3>
                    <span>{project.scope}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="concept section" id="concepto">
          <div className="container">
            <SectionHeading
              kicker="Del concepto a la ejecución"
              title={<>Pensar, visualizar,<br /><span>hacer realidad.</span></>}
              copy="Una edificación comercial de tres niveles, representada en tres etapas. Observa el acceso en esquina y el ritmo de sus vanos."
            />
            <div className="concept__flow">
              {conceptStages.map((stage, index) => (
                <article className="concept-stage" key={stage.title}>
                  <div className="concept-stage__visual" aria-hidden="true">
                    <img src={stage.photo} alt="" loading="lazy" />
                    <span>{stage.label}</span>
                  </div>
                  <div className="concept-stage__copy">
                    <span>{stage.number}</span>
                    <h3>{stage.title}</h3>
                    <p>{stage.copy}</p>
                  </div>
                  {index < conceptStages.length - 1 && <ArrowIcon />}
                </article>
              ))}
            </div>
            <p className="concept__note">Secuencia visual demostrativa</p>
          </div>
        </section>

        <section className="visualization section" id="visualizacion" aria-labelledby="visualization-title">
          <div className="container">
            <SectionHeading kicker="Capacidades técnicas complementarias" title={<span id="visualization-title">Apoyo técnico a la medida.</span>} copy="Contrata cada capacidad individualmente o intégrala a los servicios de proyecto, supervisión y construcción." />
          </div>
          <div className="container technical-capabilities" aria-label="Capacidades técnicas complementarias">
            {technicalCapabilities.map(([title, copy, icon], index) => (
              <article key={title}>
                <div><span>{String(index + 1).padStart(2, '0')}</span>{icon}</div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about section" id="nosotros">
          <div className="container about__grid">
            <div className="about__visual" aria-hidden="true">
              <EngineeringDetailVisual />
              <div className="about__visual-x">X</div>
              <div className="about__visual-meta"><span>Revisión técnica</span><strong>Plano · estructura · control</strong></div>
            </div>
            <div className="about__content">
              <p className="eyebrow"><span /> Nosotros</p>
              <h2>Una iniciativa profesional con <em>visión técnica.</em></h2>
              <p className="about__lead">FRACXA Ingeniería Civil es una iniciativa profesional enfocada en proyectos, supervisión y construcción de ingeniería civil.</p>
              <p>Estamos construyendo una forma de trabajo basada en la planeación, la precisión y el seguimiento responsable de cada etapa.</p>
            </div>
          </div>
        </section>

        <section className="principles section" aria-labelledby="principles-title">
          <div className="container">
            <div className="principles__intro">
              <p className="eyebrow eyebrow--light"><span /> Cómo trabajamos</p>
              <h2 id="principles-title">Criterios para <em>decidir en obra.</em></h2>
            </div>
            <div className="principles__grid">
              {differentiators.map(([number, title, copy]) => (
                <article key={title}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="process section" id="proceso">
          <div className="container">
            <div className="process__heading">
              <div><p className="eyebrow"><span /> Nuestro proceso</p><h2>Claridad en cada<br /><em>etapa del proyecto.</em></h2></div>
              <p>Una secuencia simple para mantener continuidad técnica, control y comunicación.</p>
            </div>
            <ol className="process__flow">
              {process.map(([step, copy], index) => (
                <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong><p>{copy}</p>{index < process.length - 1 && <ArrowIcon />}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="contact section" id="contacto">
          <div className="contact__x" aria-hidden="true">X</div>
          <div className="container contact__grid">
            <div>
              <p className="eyebrow eyebrow--light"><span /> Hablemos</p>
              <h2>Construyamos tu <em>próximo proyecto</em></h2>
            </div>
            <div className="contact__status">
              <span aria-hidden="true" />
              <p>Describe el alcance, la ubicación y los servicios de ingeniería civil que necesitas.</p>
              {!__STAGING__ && siteConfig.contact.captureEnabled && siteConfig.contact.respondentUrl ? (
                <a className="button button--primary" href={siteConfig.contact.respondentUrl} target="_blank" rel="noopener noreferrer">Cuéntanos sobre tu proyecto<span className="sr-only"> (abre en otra pestaña)</span></a>
              ) : (
                <>
                  <button type="button" className="button" disabled>Cuéntanos sobre tu proyecto</button>
                  <small>La recepción de solicitudes aún no está disponible.</small>
                </>
              )}
              {__STAGING__ ? (
                <div>
                  <button type="button" className="button button--whatsapp" disabled>Contactar por WhatsApp</button>
                  <small>Entorno de prueba · Contacto deshabilitado</small>
                </div>
              ) : (
              <div>
                <a className="button button--whatsapp" href={siteConfig.contact.whatsAppUrl} target="_blank" rel="noopener noreferrer" aria-describedby="whatsapp-atencion">
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                    <path d="M20.52 3.45A11.82 11.82 0 0 0 12.1 0C5.54 0 .2 5.34.2 11.9c0 2.1.55 4.16 1.59 5.97L.1 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01C18.66 23.8 24 18.46 24 11.9c0-3.18-1.24-6.17-3.48-8.45ZM12.1 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.43-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.48.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                  </svg>
                  Contactar por WhatsApp<span className="sr-only"> (abre en otra pestaña)</span>
                </a>
                <small id="whatsapp-atencion">Habla con nuestro equipo en WhatsApp Business.</small>
              </div>
              )}
              <a className="privacy-link" href="#aviso-de-privacidad" onClick={openNotice}>Consultar el aviso de privacidad</a>
            </div>
          </div>
        </section>
        <details ref={noticeRef} className="container privacy-notice">
          <summary id="aviso-de-privacidad"><h2>Aviso de privacidad integral</h2></summary>
          {__STAGING__ ? (
            <p>Ejemplo de prueba. Esta copia tiene desactivados el formulario y WhatsApp. Consulta el aviso vigente en el portal oficial de FRACXA.</p>
          ) : __NOTICE_TEXT__ ? (
            <>
              {!__NOTICE_TEXT__.startsWith('Versión ') && <p>Versión 1.0 · Aprobada por el responsable</p>}
              {__NOTICE_TEXT__.split(/\n\s*\n/).map((block) => block.startsWith('## ')
                ? <h3 key={block}>{block.slice(3)}</h3>
                : <p key={block}>{block}</p>)}
            </>
          ) : <p>La publicación del aviso integral está pendiente de autorización.</p>}
        </details>
      </main>

      <footer className="footer">
        <div className="container footer__main">
          <a className="brand brand--footer" aria-label="FRACXA Ingeniería Civil, inicio" href="#inicio"><BrandMark /></a>
          <p>{siteConfig.descriptor}</p>
          <a href="#inicio">Volver arriba <span>↑</span></a>
        </div>
        <div className="container footer__bottom"><span>© {new Date().getFullYear()} FRACXA Ingeniería Civil</span><a className="privacy-link" href="#aviso-de-privacidad" onClick={openNotice}>Aviso de privacidad</a><span>{siteConfig.statusNote}</span></div>
      </footer>
    </>
  )
}

function SectionHeading({ kicker, title, copy }: { kicker: string; title: ReactNode; copy: string }) {
  return <div className="section-heading"><div><p className="eyebrow"><span /> {kicker}</p><h2>{title}</h2></div><p>{copy}</p></div>
}

function BrandMark() {
  return <img className="brand-mark" src={brandLogo} width="2172" height="724" alt="" />
}

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg>
}

function DraftingIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 39 32 15l8 8-16 16H8Z" /><path d="m27 20 8 8M15 32l5 5M8 39v-8l8 8" /></svg>
}

function SurveyIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="15" r="8" /><path d="M24 23v6M18 29h12M21 29l-8 14M27 29l8 14M24 29v14M18 15h12" /></svg>
}

function BuildIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 40h32M12 40V20h24v20M18 40V28h12v12M8 20h32M16 20V9h16v11M13 14h22" /></svg>
}

function EngineeringDetailVisual() {
  return (
    <svg className="engineering-detail" viewBox="0 0 640 520">
      <g className="engineering-detail__grid"><path d="M0 80h640M0 160h640M0 240h640M0 320h640M0 400h640M80 0v520M160 0v520M240 0v520M320 0v520M400 0v520M480 0v520M560 0v520" /></g>
      <g className="engineering-detail__structure"><path d="M88 422h464M126 422V205h388v217M126 205h388M184 205V128h272v77M184 128h272M214 422V274h212v148M214 274h212M320 128v294" /><path d="m126 422 88-148 106 148 106-148 88 148" /></g>
      <g className="engineering-detail__dimensions"><path d="M110 455h420M110 447v16M530 447v16M68 190V438M60 190h16M60 438h16" /><circle cx="126" cy="205" r="6" /><circle cx="514" cy="205" r="6" /><circle cx="320" cy="274" r="6" /></g>
    </svg>
  )
}

function RenderCapabilityIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="m7 18 17-9 17 9-17 9-17-9Zm0 0v13l17 8 17-8V18M24 27v12" /><path className="capability-icon__accent" d="m12 29 12 6 12-6" /></svg>
}

function TopographyCapabilityIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="14" r="7" /><path d="M24 21v7M18 28h12M20 28 11 43M28 28l9 15M24 28v15M17 14h14" /><path className="capability-icon__accent" d="M6 38c7-4 12 4 19 0s11 3 17-1" /></svg>
}

function BudgetCapabilityIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 7h28v34H10zM16 15h16M16 22h7M16 29h7M28 22h4M28 29h4M16 36h16" /><path className="capability-icon__accent" d="M10 7h28v7H10" /></svg>
}

function DocumentationCapabilityIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 6h18l7 7v29H12zM30 6v8h7M18 21h13M18 27h13M18 33h9" /><path className="capability-icon__accent" d="m30 38 4 4 8-10" /></svg>
}

export default App
