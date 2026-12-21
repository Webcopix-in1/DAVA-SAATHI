import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path derived from the GitHub repository name in Actions; root locally.
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const base = process.env.VITE_BASE_PATH ?? (repoName ? `/${repoName}/admin/` : '/');

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: true,
    port: 5175,
  },
  preview: {
    host: true,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
