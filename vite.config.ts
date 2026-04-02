import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Project repo → Pages URL is https://USERNAME.github.io/REPO_NAME/
// Must match the repo name (case-sensitive in the path GitHub uses).
export default defineConfig({
  plugins: [react()],
  base: '/SpecialistArchitect/',
})
