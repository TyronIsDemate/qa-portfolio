import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base must match the repo name for GitHub Pages project sites:
// https://TyronIsDemate.github.io/qa-portfolio/
export default defineConfig({
  plugins: [react()],
  base: '/qa-portfolio/',
})
