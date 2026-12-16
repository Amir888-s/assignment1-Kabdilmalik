const { getInfo, getBooks, getBook } = require('./handlers');

async function route(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const bookMatch = url.pathname.match(/^\/api\/books\/([^/]+)$/);

  let allowedMethods;

  if (
    url.pathname === '/' ||
    url.pathname === '/api/books' ||
    bookMatch
  ) {
    allowedMethods = ['GET'];
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({
      error: {
        status: 404,
        message: 'Route not found'
      }
    }));
    return;
  }

  if (!allowedMethods.includes(req.method)) {
    res.writeHead(405, {
      Allow: allowedMethods.join(', ')
    });
    res.end(JSON.stringify({
      error: {
        status: 405,
        message: 'Method not allowed'
      }
    }));
    return;
  }

  if (url.pathname === '/') {
    return getInfo(req, res);
  }

  if (url.pathname === '/api/books') {
    return getBooks(req, res, url);
  }

  return getBook(req, res, bookMatch[1]);
}

module.exports = { route };