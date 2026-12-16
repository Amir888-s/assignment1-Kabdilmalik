const { randomUUID } = require('crypto');
const { readAll, writeAll } = require('./storage');
const { parseBody, sendJson } = require('./utils');
const { validateBook } = require('./validate');

function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: 'Kabdilmalik Amir',
      group: 'SE-2532',
      variant: 1,
      resource: 'books',
      endpoints: [
        'GET /',
        'GET /api/books?author=<author>',
        'GET /api/books/:id',
        'POST /api/books',
        'PUT /api/books/:id',
        'PATCH /api/books/:id',
        'DELETE /api/books/:id'
      ]
    }
  });
}

async function getBooks(req, res, url) {
  let books = await readAll();
  const author = url.searchParams.get('author');

  if (author !== null) {
    books = books.filter((book) => {
      return book.author.toLowerCase() === author.toLowerCase();
    });
  }

  sendJson(res, 200, {
    count: books.length,
    data: books
  });
}

async function getBook(req, res, id) {
  const books = await readAll();
  const book = books.find((book) => book.id === id);

  if (!book) {
    sendJson(res, 404, {
      error: {
        status: 404,
        message: 'Book not found'
      }
    });
    return;
  }

  sendJson(res, 200, {
    data: book
  });
}

async function createBook(req, res) {
  const body = await parseBody(req);
  const { errors, data } = validateBook(body);

  if (errors.length > 0) {
    sendJson(res, 400, {
      error: {
        status: 400,
        message: 'Validation failed',
        details: errors
      }
    });
    return;
  }

  const now = new Date().toISOString();

  const book = {
    id: randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now
  };

  const books = await readAll();
  books.push(book);
  await writeAll(books);

  sendJson(res, 201, {
    data: book
  }, {
    Location: `/api/books/${book.id}`
  });
}

async function replaceBook(req, res, id) {
  const books = await readAll();
  const index = books.findIndex((book) => book.id === id);

  if (index === -1) {
    sendJson(res, 404, {
      error: {
        status: 404,
        message: 'Book not found'
      }
    });
    return;
  }

  const body = await parseBody(req);
  const { errors, data } = validateBook(body);

  if (errors.length > 0) {
    sendJson(res, 400, {
      error: {
        status: 400,
        message: 'Validation failed',
        details: errors
      }
    });
    return;
  }

  const updatedBook = {
    id: books[index].id,
    ...data,
    createdAt: books[index].createdAt,
    updatedAt: new Date().toISOString()
  };

  books[index] = updatedBook;
  await writeAll(books);

  sendJson(res, 200, {
    data: updatedBook
  });
}

async function patchBook(req, res, id) {
  const books = await readAll();
  const index = books.findIndex((book) => book.id === id);

  if (index === -1) {
    sendJson(res, 404, {
      error: {
        status: 404,
        message: 'Book not found'
      }
    });
    return;
  }

  const body = await parseBody(req);
  const { errors, data } = validateBook(body, true);

  if (errors.length > 0) {
    sendJson(res, 400, {
      error: {
        status: 400,
        message: 'Validation failed',
        details: errors
      }
    });
    return;
  }

  const updatedBook = {
    ...books[index],
    ...data,
    updatedAt: new Date().toISOString()
  };

  books[index] = updatedBook;
  await writeAll(books);

  sendJson(res, 200, {
    data: updatedBook
  });
}

async function deleteBook(req, res, id) {
  const books = await readAll();
  const index = books.findIndex((book) => book.id === id);

  if (index === -1) {
    sendJson(res, 404, {
      error: {
        status: 404,
        message: 'Book not found'
      }
    });
    return;
  }

  books.splice(index, 1);
  await writeAll(books);

  res.writeHead(204);
  res.end();
}

module.exports = {
  getInfo,
  getBooks,
  getBook,
  createBook,
  replaceBook,
  patchBook,
  deleteBook
};