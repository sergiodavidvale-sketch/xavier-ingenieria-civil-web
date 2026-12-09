import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, mode }) => {
  const preview = command === 'serve' && mode === 'candidate'
    ? loadEnv(mode, '.', 'FRACXA_PREVIEW_') : {}
  return {
    base: './',
    plugins: [react()],
    define: {
      __NOTICE_TEXT__: JSON.stringify(preview.FRACXA_PREVIEW_NOTICE || ''),
      __RESPONDENT_URL__: JSON.stringify(preview.FRACXA_PREVIEW_FORM || ''),
    },
  }
})
