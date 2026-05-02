const express = require('express');
const healthRouter = require('./routes/health');

const app = express();

app.use(express.json());

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/health', healthRouter);

// Placeholder for any other existing / future routes
// app.use('/api/users', usersRouter);

// 404 handler – keeps existing routes safe
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

module.exports = app;
