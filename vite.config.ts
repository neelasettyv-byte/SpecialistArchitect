import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Local dev: base is '/'. CI sets VITE_BASE_PATH (see .github/workflows/deploy.yml).
// Manual prod build for a project repo: VITE_BASE_PATH=/YourRepoName/ npm run build
const base = process.env.VITE_BASE_PATH ?? '/'

export default defineConfig({
  plugins: [react()],
  base: base.endsWith('/') ? base : `${base}/`,
})
