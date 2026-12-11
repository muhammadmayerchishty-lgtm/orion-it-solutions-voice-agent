# ORION haunted-house walkthrough

- Treat SITE_MAP.md as the content inventory. Change visuals and arrangement only. Preserve all existing copy, the official logo, contact details, routes, links, the voice agent, the AI chat and the WhatsApp button.
- Use plain Three.js for the walkthrough. Use the existing pinned version in package.json or, if absent, add exactly one pinned Three.js version. Add no heavy dependencies, React Three Fiber or Drei. The existing starfield currently relies on React Three Fiber.
- Keep Node engines at `>=20`. Keep the Vite scripts `dev`, `build` and `preview`, with `build` set to `vite build` and no TypeScript check in the build. Keep Vite base `/` and output `dist`. Keep Vercel framework `vite`, output directory `dist` and the SPA rewrite to `/index.html`. Preserve the existing dedicated voice-agent route rewrite before the catchall.
- Keep new images under `public/images/` and reference them through lowercase-hyphen `/images/...` paths. Preserve existing content assets and downloads. Missing images must never break the layout or the build. Keep the asset checker warn-only.
- Isolate each optional feature with an error boundary or equivalent scoped recovery. Always provide a fallback. Environment variables are optional and require working fallbacks.
- Animate only transform and opacity. Pause rendering off-screen and in hidden tabs. Respect `prefers-reduced-motion`.
- Keep .gitignore limited to `node_modules`, `dist` and `.env`.
