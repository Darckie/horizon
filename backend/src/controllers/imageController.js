const { pexelsApiKey } = require('../config/env');

async function searchImages(req, res) {
  const query = String(req.query.query || '').trim();
  if (!query) return res.status(400).json({ message: 'query is required' });
  if (!pexelsApiKey) {
    return res.json({
      images: [],
      message: 'PEXELS_API_KEY missing; add key to enable image search.',
    });
  }

  const response = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=16`, {
    headers: {
      Authorization: pexelsApiKey,
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Pexels API failed: ${response.status} ${text}`);
  }

  const data = await response.json();
  const images = (data.photos || []).map((photo) => ({
    id: String(photo.id),
    thumbUrl: photo.src?.medium,
    fullUrl: photo.src?.large2x || photo.src?.large || photo.src?.original,
    alt: photo.alt || '',
    author: photo.photographer || '',
  }));

  res.json({ images });
}

module.exports = { searchImages };
