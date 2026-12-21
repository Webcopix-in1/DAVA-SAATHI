import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Derive the GitHub Pages base path from the repository name provided by
// GitHub Actions. Nothing is hardcoded to a specific owner or repository URL.
// Locally (no GITHUB_REPOSITORY) the app is served from the root.
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const base = process.env.VITE_BASE_PATH ?? (repoName ? `/${repoName}/customer/` : '/');

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: true,
    port: 5173,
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
