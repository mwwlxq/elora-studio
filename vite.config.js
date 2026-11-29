import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [{
    name: 'social-image-url',
    transformIndexHtml(html) {
      const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
      return host ? html.replace('content="/og.jpg"', 'content="https://' + host + '/og.jpg"') : html;
    }
  }],
  build: { rollupOptions: { input: { studio: 'index.html', project: 'project.html' } } }
});
