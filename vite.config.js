import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ensures assets work on any GitHub Pages repository subpath
export default defineConfig({
  plugins: [react()],
  base: './',
});
