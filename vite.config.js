import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Frontend bundler configuration (CI: CFG-004)
export default defineConfig({
  plugins: [react()],
});
