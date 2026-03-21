const express = require('express');
const cors = require('cors');
const storyRoutes = require('./routes/storyRoutes');
const aiRoutes = require('./routes/aiRoutes');
const imageRoutes = require('./routes/imageRoutes');

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/stories', storyRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/images', imageRoutes);

app.use((err, _req, res, _next) => {
  const message = err instanceof Error ? err.message : 'Unexpected server error';
  res.status(500).json({ message });
});

module.exports = app;
