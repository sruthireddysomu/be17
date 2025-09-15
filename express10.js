// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory book store
let books = [
  { id: 1, title: 'Node.js Basics' },
  { id: 2, title: 'Express Guide' }
];

// GET /books — list all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// POST /books — add a new book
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

// PUT /books/:id — update book title
app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'New title is required.' });
  }

  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  book.title = title;
  res.status(200).json({ ...book, status: 'Book updated' });
});

// ✅ NEW: DELETE /books/:id — remove book by ID
app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const initialLength = books.length;

  books = books.filter(b => b.id !== bookId);

  if (books.length === initialLength) {
    return res.status(404).json({ error: 'Book not found' });
  }

  res.status(200).json({ status: 'Book deleted' });
});

// Start server
app.listen(PORT, () => {
  console.log(`📚 Books API running at http://localhost:${PORT}`);
});
