const http = require('http');
const { route } = require('./router');
const { sendJson } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const startedAt = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - startedAt;

    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.url} ` +
      `${res.statusCode} - ${duration}ms`
    );
  });

  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  try {
    await route(req, res);
  } catch (error) {
    const status = error.status === 400 ? 400 : 500;

    if (status === 500) {
      console.error(error);
    }

    sendJson(res, status, {
      error: {
        status,
        message: status === 400
          ? error.message
          : 'Internal server error'
      }
    });
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});