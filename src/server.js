const http = require('http');
const { route } = require('./router');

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
    console.error(error);

    res.writeHead(500);
    res.end(JSON.stringify({
      error: {
        status: 500,
        message: 'Internal server error'
      }
    }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});