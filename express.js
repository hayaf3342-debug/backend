const express = require('express');
const app = express();
const port = 8080;

app.get('/', (req, res) => {
  res.send('Hello Sana from Express.js!');
  res.send('welcome to the backend');
});

app.listen(port, () => {
  console.log(`Express server running at http://localhost:${port}`);
});