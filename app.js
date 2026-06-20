const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello from inside a Docker container!');
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', message: 'App is running fine' });
});

app.listen(PORT, () => {
  console.log(`App running on http://localhost:${PORT}`);
});