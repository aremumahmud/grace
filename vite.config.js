import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Dev-only middleware that routes /api/* to the serverless handlers in /api,
 * so forms work under `npm run dev` without `vercel dev`. In production, Vercel
 * serves these functions directly. Env vars are loaded from .env (server-side only).
 */
function apiDevServer(env) {
  return {
    name: 'api-dev-server',
    apply: 'serve',
    configureServer(server) {
      // Expose non-VITE env vars to the handlers during dev.
      for (const [k, v] of Object.entries(env)) {
        if (!k.startsWith('VITE_') && process.env[k] === undefined) process.env[k] = v;
      }
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/')) return next();
        const name = req.url.split('?')[0].replace(/^\/api\//, '').replace(/\/$/, '');
        // Polyfill the Vercel Node response helpers on the raw Node res.
        if (typeof res.status !== 'function') {
          res.status = (code) => { res.statusCode = code; return res; };
        }
        if (typeof res.json !== 'function') {
          res.json = (obj) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); return res; };
        }
        try {
          const mod = await server.ssrLoadModule(`/api/${name}.js`);
          await mod.default(req, res);
        } catch (err) {
          server.config.logger.error(`[api-dev] ${name}: ${err.message}`);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ success: false, message: 'Development API error.' }));
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), apiDevServer(env)],
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
          },
        },
      },
    },
  };
});
