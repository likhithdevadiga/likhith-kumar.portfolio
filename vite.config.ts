import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base './' lets the build work on any GitHub Pages repo path or Vercel without edits
export default defineConfig({ base: './', plugins: [react()] })
