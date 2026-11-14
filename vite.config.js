import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Faz /esp (sem barra final) abrir /esp/index.html no dev e no preview
const espRoute = () => {
  const rewrite = (req, _res, next) => {
    if (req.url && /^\/esp(\?|$)/.test(req.url)) req.url = req.url.replace('/esp', '/esp/');
    next();
  };
  return {
    name: 'esp-route',
    configureServer(server) { server.middlewares.use(rewrite); },
    configurePreviewServer(server) { server.middlewares.use(rewrite); },
  };
};

export default defineConfig({
  appType: 'mpa',
  plugins: [espRoute()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        esp: resolve(__dirname, 'esp/index.html'),
      },
    },
  },
});
