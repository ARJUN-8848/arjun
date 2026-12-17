import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
const pages = ['index', 'about', 'project', 'certificate', 'contact', 'awardshonors']
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { rollupOptions: { input: Object.fromEntries(pages.map((p) => [p, `${p}.html`])) } },
})
