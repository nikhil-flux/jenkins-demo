const { test, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('./app');

let server;
let url;

before(() => new Promise((resolve) => {
  server = app.listen(0, () => {
    url = `http://127.0.0.1:${server.address().port}`;
    resolve();
  });
}));

after(() => server.close());

test('GET /health returns ok', async () => {
  const res = await fetch(`${url}/health`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
});

test('GET / returns app name and version', async () => {
  const res = await fetch(url);
  const body = await res.json();
  assert.strictEqual(body.app, 'jenkins-demo');
  assert.ok(body.version);
});

test('unknown route returns 404', async () => {
  const res = await fetch(`${url}/nope`);
  assert.strictEqual(res.status, 404);
});
