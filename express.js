// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Modular route import
const welcomeRoute = require('./routes/welcome');

// Middleware (optional for future JSON parsing)
app.use(express.json());

// Route setup
app.use('/welcome-json', welcomeRoute);

// Server start
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
