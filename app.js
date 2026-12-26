const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.json({ app: 'jenkins-demo', version: process.env.APP_VERSION || 'dev' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  const server = app.listen(port, () => console.log(`Listening on ${port}`));
  process.on('SIGTERM', () => server.close());
}

module.exports = app;
