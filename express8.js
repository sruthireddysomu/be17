// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory book store
let books = [
  { id: 1, title: 'Node.js Basics' }
];

// GET /books — list all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// ✅ NEW: POST /books — add a new book
app.post('/books', (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required.' });
  }

  const newBook = {
    id: books.length + 1,
    title
  };

  books.push(newBook);
  res.status(201).json({ ...newBook, status: 'Book added' });
});

// Start server
app.listen(PORT, () => {
  console.log(`📚 Books API running at http://localhost:${PORT}`);
});
