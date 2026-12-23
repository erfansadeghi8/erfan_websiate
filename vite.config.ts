import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const siteUrl = process.env.VITE_SITE_URL || 'https://erfan-websiate.pages.dev/'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'inject-site-url',
      transformIndexHtml(html) {
        return html.replace(/%VITE_SITE_URL%/g, siteUrl)
      },
    },
  ],
  base: '/',
})
