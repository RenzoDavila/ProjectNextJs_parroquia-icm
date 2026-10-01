const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

const port = parseInt(process.env.PORT || '3000', 10);
const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer((req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error handling request:', err);
      res.statusCode = 500;
      res.end('Internal Server Error');
    }
  });

  server.listen(port, () => {
    console.log(
      `> Server listening at http://localhost:${port} as ${
        dev ? 'development' : process.env.NODE_ENV
      }`
    );
  });

  // Manejo de errores del servidor HTTP
  server.on('error', (err) => {
    console.error('Server error:', err);
  });

  // Shutdown graceful: cerrar conexiones limpiamente al recibir señales de terminación
  const shutdown = (signal) => {
    console.log(`> Received ${signal}. Shutting down gracefully...`);
    server.close(() => {
      console.log('> Server closed.');
      process.exit(0);
    });

    // Forzar cierre si no termina en 10 segundos
    setTimeout(() => {
      console.error('> Forced shutdown after timeout.');
      process.exit(1);
    }, 10000);
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}).catch((err) => {
  console.error('Error starting server:', err);
  process.exit(1);
});

// Capturar errores no manejados para evitar que el proceso se caiga silenciosamente
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});