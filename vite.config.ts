import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// User/org site (yourusername.github.io): keep base '/'.
// Project site (yourusername.github.io/repo/): set base to '/repo/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
