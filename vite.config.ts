import { defineConfig, loadEnv, type UserConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, mode }): UserConfig => {
  const staging = command === 'build' && mode === 'staging'
  const portfolio = command === 'build' && mode === 'portfolio'
  const candidate = command === 'serve' && mode === 'candidate'
  const preview = candidate ? loadEnv(mode, '.', 'FRACXA_PREVIEW_') : {}
  const pages = command === 'build' && mode === 'production'
    ? loadEnv(mode, '.', 'FRACXA_PAGES_') : {}
  const notice = (candidate ? preview.FRACXA_PREVIEW_NOTICE : pages.FRACXA_PAGES_NOTICE)?.trim() || ''
  const enabled = candidate || pages.FRACXA_PAGES_CAPTURE === 'true'
  const url = enabled
    ? (candidate ? preview.FRACXA_PREVIEW_FORM : pages.FRACXA_PAGES_FORM)?.trim() || ''
    : ''

  if ((pages.FRACXA_PAGES_REQUIRED === 'true' || enabled) && !candidate && !notice) {
    throw new Error('El build de publicación requiere el aviso integral aprobado.')
  }
  if (enabled && !candidate && !/^https:\/\/docs\.google\.com\/forms\/d\/e\/[A-Za-z0-9_-]+\/viewform(?:\?[^#\s]*)?$/.test(url)) {
    throw new Error('La captación requiere un enlace oficial de encuestado.')
  }
  return {
    base: './',
    build: portfolio ? { outDir: 'dist-portfolio', rolldownOptions: {input: {portfolio:'portfolio/index.html'}} } : staging ? { rolldownOptions: { input: { main: 'index.html', budget: 'presupuestos/index.html', admin: 'administracion/index.html', projects: 'proyectos/index.html' } } } : undefined,
    plugins: [
      react(),
      {
        name: 'fracxa-staging-html',
        transformIndexHtml(html) {
          if (!staging) return html
          return html.replace('</head>', '  <meta name="robots" content="noindex, nofollow, noarchive" />\n  </head>')
            .replace('<title>FRACXA Ingeniería Civil</title>', '<title>FRACXA Ingeniería Civil · Prueba</title>')
        },
      },
    ],
    define: {
      __STAGING__: JSON.stringify(staging),
      __NOTICE_TEXT__: JSON.stringify(notice),
      __RESPONDENT_URL__: JSON.stringify(url),
      __CAPTURE_ENABLED__: JSON.stringify(enabled),
    },
  }
})

