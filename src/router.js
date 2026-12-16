const {
  getInfo,
  getBooks,
  getBook,
  createBook,
  replaceBook,
  patchBook,
  deleteBook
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
    allowedMethods = ['GET', 'PUT', 'PATCH', 'DELETE'];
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

  const id = bookMatch[1];

  if (req.method === 'PUT') {
    return replaceBook(req, res, id);
  }

  if (req.method === 'PATCH') {
    return patchBook(req, res, id);
  }
  if (req.method === 'DELETE') {
    return deleteBook(req, res, id);
  } 

  return getBook(req, res, id);
}

module.exports = { route };