const {
  getInfo,
  getBooks,
  getBook,
  createBook
} = require('./handlers');

const { sendJson } = require('./utils');

async function route(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const bookMatch = url.pathname.match(/^\/api\/books\/([^/]+)$/);

  let allowedMethods;

  if (url.pathname === '/') {
    allowedMethods = ['GET'];
  } else if (url.pathname === '/api/books') {
    allowedMethods = ['GET', 'POST'];
  } else if (bookMatch) {
    allowedMethods = ['GET'];
  } else {
    sendJson(res, 404, {
      error: {
        status: 404,
        message: 'Route not found'
      }
    });
    return;
  }

  if (!allowedMethods.includes(req.method)) {
    sendJson(res, 405, {
      error: {
        status: 405,
        message: 'Method not allowed'
      }
    }, {
      Allow: allowedMethods.join(', ')
    });
    return;
  }

  if (url.pathname === '/') {
    return getInfo(req, res);
  }

  if (url.pathname === '/api/books') {
    if (req.method === 'POST') {
      return createBook(req, res);
    }

    return getBooks(req, res, url);
  }

  return getBook(req, res, bookMatch[1]);
}

module.exports = { route };