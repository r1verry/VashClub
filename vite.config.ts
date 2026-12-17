import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages serves this repository from /VashBarberClub/.
// Local development and preview use the root path.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/VashBarberClub/' : '/',
  plugins: [react(), tailwindcss()],
});
