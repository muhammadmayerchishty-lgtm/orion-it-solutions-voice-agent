import fs from 'fs';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { ROUTE_SEO, SEO_FAQS } from './src/data/seo-content.ts';
const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function orionStaticRouteSeoPlugin(): Plugin {
  return { name: 'orion-static-route-seo',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = new URL(req.url || '/', 'http://localhost');
        if (url.pathname.replace(/\/$/, '') === '/ai-voice-agents-for-business') {
          req.url = '/ai-voice-agents-for-business/index.html' + url.search;
        }
        next();
      });
    },
    closeBundle() {
    const dist = path.resolve(import.meta.dirname, 'dist');
    const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
    for (const [route, meta] of Object.entries(ROUTE_SEO)) {
      let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
      const tags: Record<string, string> = { description: meta.description, 'og:title': meta.title, 'og:description': meta.description, 'og:url': meta.canonical, 'og:image': meta.ogImage, 'og:image:alt': meta.ogImageAlt, 'twitter:title': meta.title, 'twitter:description': meta.description, 'twitter:image': meta.ogImage };
      for (const [name, content] of Object.entries(tags)) html = html.replace(new RegExp(`<meta\\s+(?:name|property)="${name}"\\s+content="[^"]*"\\s*/?>`), `<meta ${name.startsWith('og:') ? 'property' : 'name'}="${name}" content="${escapeHtml(content)}" />`);
      html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${meta.canonical}" />`)
        .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`)
        .replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root"><main><h1>${escapeHtml(meta.title)}</h1><p>${escapeHtml(meta.description)}</p><section aria-label="Frequently asked questions">${SEO_FAQS.map(f => `<h2>${escapeHtml(f.question)}</h2><p>${escapeHtml(f.answer)}</p>`).join('')}</section><a href="/#contact">Contact ORION IT SOLUTIONS</a></main></div>`);
      const dir = route === '/' ? dist : path.join(dist, route.slice(1));
      fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'index.html'), html);
    }
  }};
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [react(), tailwindcss(), orionStaticRouteSeoPlugin()],
    resolve: {
      alias: [
        {
          find: '@designcodeio/threeui/style.css',
          replacement: path.resolve(import.meta.dirname, 'src/shaders/threeui.css'),
        },
        {
          find: '@designcodeio/threeui',
          replacement: path.resolve(
            import.meta.dirname,
            'src/shaders/glass-ai-button/GlassAiButton.tsx'
          ),
        },
        {
          find: /^three$/,
          replacement: path.resolve(import.meta.dirname, 'node_modules/three/src/Three.js'),
        },
        {
          find: '@',
          replacement: path.resolve(import.meta.dirname, '.'),
        },
      ],
    },
    build: {
      outDir: 'dist',
      chunkSizeWarningLimit: 500,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'react-vendor',
                test: /\/node_modules\/(react|react-dom|scheduler)\//,
              },
              {
                name: 'motion-vendor',
                test: /\/node_modules\/(framer-motion|motion|motion-dom|motion-utils)\//,
              },
              {
                name: 'scroll-vendor',
                test: /\/node_modules\/(gsap|lenis)\//,
              },
              {
                name: 'lucide-icons',
                test: /\/node_modules\/lucide-react\//,
              },
              {
                name: 'ai-voice-sdk',
                test: /\/node_modules\/(@vapi-ai|@google\/genai|@daily-co|daily-js|livekit|events)\//,
              },
              {
                name: 'three-renderers',
                test: /\/node_modules\/three\/src\/renderers\//,
              },
              {
                name: 'three-examples',
                test: /\/node_modules\/three\/examples\//,
              },
              {
                name: 'three-core',
                test: /\/node_modules\/three\//,
              },
            ],
          },
        },
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
