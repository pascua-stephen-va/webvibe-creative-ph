import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const CASE_STUDY_SLUGS = [
  'data-analytics-101',
  'vibebill',
  'kinetictype',
  'assistifysteve-portfolio',
  'taskadjust',
  'taskscript',
  'taskpulse',
  'a-script-2-scene',
];

function normalizeViteBase(rawBase?: string): string {
  const trimmed = (rawBase || '/').trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export default defineConfig(() => {
  const base = normalizeViteBase(process.env.VITE_BASE_PATH);

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and emits GitHub Pages 404.html plus static
      // route shells for /work and /work/:slug so clean URLs resolve reliably.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const indexHtmlPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }

          const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
          fs.writeFileSync(path.resolve(distDir, '404.html'), indexHtml, 'utf8');

          const staticRoutes = ['work', ...CASE_STUDY_SLUGS.map((slug) => path.join('work', slug))];
          for (const route of staticRoutes) {
            const routeDir = path.resolve(distDir, route);
            fs.mkdirSync(routeDir, {recursive: true});
            fs.writeFileSync(path.resolve(routeDir, 'index.html'), indexHtml, 'utf8');
          }
        },
      },
    ],
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'motion/react'],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
