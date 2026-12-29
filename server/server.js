require('dotenv').config();

const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const applicationRoutes = require('./routes/applications');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/applications', applicationRoutes);

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

app.use((err, _req, res, _next) => {
  if (err instanceof mongoose.Error.ValidationError) {
    const message = Object.values(err.errors)
      .map((validationError) => validationError.message)
      .join(', ');
    return res.status(400).json({ error: message });
  }

  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ error: 'Invalid application ID format' });
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON body' });
  }

  console.error(err);
  return res.status(500).json({ error: 'Server error' });
});

async function startServer() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is required. Set it in server/.env before starting.');
    process.exitCode = 1;
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exitCode = 1;
    return;
  }

  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`TrackHire API listening on port ${port}`);
  });
}

startServer();
