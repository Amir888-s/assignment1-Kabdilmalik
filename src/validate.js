function validateBook(body, partial = false) {
  const errors = [];
  const data = {};

  for (const field of ['title', 'author']) {
    if (!Object.hasOwn(body, field)) {
      if (!partial) {
        errors.push(`${field} is required`);
      }
    } else if (
      typeof body[field] !== 'string' ||
      body[field].trim() === ''
    ) {
      errors.push(`${field} must be a non-empty string`);
    } else {
      data[field] = body[field].trim();
    }
  }

  if (Object.hasOwn(body, 'year')) {
    const currentYear = new Date().getFullYear();

    if (
      !Number.isInteger(body.year) ||
      body.year < 1450 ||
      body.year > currentYear
    ) {
      errors.push(
        `year must be an integer between 1450 and ${currentYear}`
      );
    } else {
      data.year = body.year;
    }
  }

  if (Object.hasOwn(body, 'isRead')) {
    if (typeof body.isRead !== 'boolean') {
      errors.push('isRead must be a boolean');
    } else {
      data.isRead = body.isRead;
    }
  }

  return { errors, data };
}

module.exports = { validateBook };