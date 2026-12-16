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
  let books = await readAll();

  const author = url.searchParams.get('author');

  if (author !== null) {
    books = books.filter((book) => {
      return book.author.toLowerCase() === author.toLowerCase();
    });
  }

  res.writeHead(200);
  res.end(JSON.stringify({
    count: books.length,
    data: books
  }));
  return;
}
const bookMatch = url.pathname.match(/^\/api\/books\/([^/]+)$/);

if (req.method === 'GET' && bookMatch) {
  const id = bookMatch[1];
  const books = await readAll();

  const book = books.find((book) => book.id === id);

  if (!book) {
    res.writeHead(404);
    res.end(JSON.stringify({
      error: {
        status: 404,
        message: 'Book not found'
      }
    }));
    return;
  }

  res.writeHead(200);
  res.end(JSON.stringify({
    data: book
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