export const siteConfig = {
  brand: 'FRACXA Ingeniería Civil',
  descriptor: 'Proyectos · Supervisión · Construcción',
  contact: {
    captureEnabled: __CAPTURE_ENABLED__,
    respondentUrl: __RESPONDENT_URL__,
    whatsAppUrl: __STAGING__ ? '' : 'https://wa.me/message/UB4WGRNQTHHYK1',
    email: '',
    phoneDisplay: '',
    phoneHref: '',
    location: '',
  },
  statusNote: __STAGING__ ? 'Entorno de prueba · Contacto deshabilitado' : 'Sitio demostrativo · Proyecto en desarrollo',
} as const
