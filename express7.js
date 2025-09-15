// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Static book data
const books = [
  { id: 1, title: 'Node.js Basics' }
];

// GET /books — return static array
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// Start server
app.listen(PORT, () => {
  console.log(`📚 Books API running at http://localhost:${PORT}`);
});
