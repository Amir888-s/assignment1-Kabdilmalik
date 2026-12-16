function sendJson(res, status, body, headers = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...headers
  });

  res.end(JSON.stringify(body));
}

async function parseBody(req) {
  let body = '';

  for await (const chunk of req) {
    body += chunk.toString();
  }

  let parsed;

  try {
    parsed = JSON.parse(body);
  } catch {
    const error = new Error('Invalid JSON');
    error.status = 400;
    throw error;
  }

  if (
    parsed === null ||
    typeof parsed !== 'object' ||
    Array.isArray(parsed)
  ) {
    const error = new Error('Request body must be a JSON object');
    error.status = 400;
    throw error;
  }

  return parsed;
}

module.exports = { sendJson, parseBody };