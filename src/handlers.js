const { readAll } = require('./storage');

function getInfo(req, res) {
  res.writeHead(200);
  res.end(JSON.stringify({
    data: {
      fullName: 'YOUR FULL NAME',
      group: 'YOUR GROUP',
      variant: 1,
      resource: 'books',
      endpoints: [
        'GET /',
        'GET /api/books?author=<author>',
        'GET /api/books/:id'
      ]
    }
  }));
}

async function getBooks(req, res, url) {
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
}

async function getBook(req, res, id) {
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
}

module.exports = { getInfo, getBooks, getBook };