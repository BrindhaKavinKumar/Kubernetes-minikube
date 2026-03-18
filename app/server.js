const express = require('express');
const client = require('prom-client');

const app = express();
const port = 3000;
const host = '0.0.0.0';

// default metrics
client.collectDefaultMetrics();

// custom metric
const httpRequests = new client.Counter({
  name: 'http_requests_total',
  help: 'Total HTTP requests'
});

app.get('/', (req, res) => {
  httpRequests.inc();
  res.send('Hello from Kubernetes with Observability!');
});

// 🔥 metrics endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(port, host, () => {
  console.log(`App listening on http://${host}:${port}`);
});