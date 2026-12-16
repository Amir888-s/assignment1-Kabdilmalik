const http = require('http');
const { readAll } = require('./storage');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  try {
    const url = new URL(req.url, 'http://localhost');

    if (req.method === 'GET' && url.pathname === '/') {
      res.writeHead(200);
      res.end(JSON.stringify({
        message: 'Welcome to my Books API!'
      }));
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/books') {
      const books = await readAll();

      res.writeHead(200);
      res.end(JSON.stringify({
        count: books.length,
        data: books
      }));
      return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({
      error: {
        status: 404,
        message: 'Route not found'
      }
    }));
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