export const siteConfig = {
  brand: 'FRACXA Ingeniería Civil',
  descriptor: 'Proyectos · Supervisión · Construcción',
  contact: {
    captureEnabled: import.meta.env.DEV && import.meta.env.MODE === 'candidate',
    respondentUrl: __RESPONDENT_URL__,
    email: '',
    phoneDisplay: '',
    phoneHref: '',
    location: '',
  },
  statusNote: 'Sitio demostrativo · Proyecto en desarrollo',
} as const
