import { defineConfig, type PluginOption } from 'vite';
import react from '@vitejs/plugin-react';
import backloop from 'vite-plugin-backloop.dev';

// GitHub Pages serves the gh-pages branch under /app-web-jsforms/; dev serves from the root
export default defineConfig(({ command, isPreview }) => {
  const plugins: PluginOption[] = [react()];
  if (command === 'serve') plugins.push(backloop('app-web-jsforms'));
  return {
    base: command === 'build' || isPreview ? '/app-web-jsforms/' : '/',
    server: { port: 5173 },
    plugins,
    build: {
      outDir: 'dist'
    }
  };
});
