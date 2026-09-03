// Simple smoke test script for teacher APIs.
// Usage: set environment variables SERVER_URL and SESSION_COOKIE, then run `node smoke_api.js`

const fetch = require('node-fetch');

const SERVER = process.env.SERVER_URL || 'http://localhost:3000';
const COOKIE = process.env.SESSION_COOKIE || '';

if (!COOKIE) {
  console.error('Please set SESSION_COOKIE environment variable to an authenticated teacher session cookie.');
  process.exit(1);
}

async function api(path, opts = {}) {
  opts.headers = opts.headers || {};
  opts.headers.Cookie = COOKIE;
  const res = await fetch(SERVER + path, opts);
  const text = await res.text();
  let json;
  try { json = JSON.parse(text); } catch (e) { json = text; }
  return { status: res.status, body: json };
}

(async () => {
  console.log('Fetching students (smoke)');
  console.log(await api('/api/teacher/students'));

  console.log('Fetching quizzes');
  console.log(await api('/api/teacher/quizzes'));

  console.log('Attempting assign-to-all (dry)');
  const assignRes = await api('/api/teacher/quizzes/assign', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quiz_id: 1, assign_to_all: true })
  });
  console.log(assignRes);
})();
