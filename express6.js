// server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory profile store
let profiles = [];

// POST /profile — create and store profile
app.post('/profile', (req, res) => {
  const { name, age } = req.body;
  if (!name || !age) {
    return res.status(400).json({ error: 'Name and age are required.' });
  }

  profiles.push({ name, age });
  res.status(201).json({ name, age, status: 'Profile created' });
});

// GET /profile/:name — retrieve profile by name
app.get('/profile/:name', (req, res) => {
  const { name } = req.params;
  const profile = profiles.find(p => p.name.toLowerCase() === name.toLowerCase());

  if (profile) {
    res.status(200).json(profile);
  } else {
    res.status(404).json({ error: 'Profile not found' });
  }
});

// GET /profiles — list all profiles
app.get('/profiles', (req, res) => {
  res.status(200).json(profiles);
});

// PUT /profile/:name — update age
app.put('/profile/:name', (req, res) => {
  const { name } = req.params;
  const { age } = req.body;

  const profile = profiles.find(p => p.name.toLowerCase() === name.toLowerCase());

  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  if (!age) {
    return res.status(400).json({ error: 'New age is required.' });
  }

  profile.age = age;
  res.status(200).json({ ...profile, status: 'Profile updated' });
});

// ✅ NEW: DELETE /profile/:name — remove profile
app.delete('/profile/:name', (req, res) => {
  const { name } = req.params;
  const initialLength = profiles.length;

  profiles = profiles.filter(p => p.name.toLowerCase() !== name.toLowerCase());

  if (profiles.length === initialLength) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json({ status: 'Profile deleted' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
