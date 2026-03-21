const Story = require('../models/Story');

function getWordCount(blocks = []) {
  const text = blocks
    .filter((b) => b.type === 'text')
    .map((b) => b.text || '')
    .join(' ')
    .trim();
  if (!text) return 0;
  return text.split(/\s+/).length;
}

async function createStory(req, res) {
  const story = await Story.create({
    ...req.body,
    wordCount: getWordCount(req.body.blocks),
  });
  res.status(201).json({ story });
}

async function getStories(req, res) {
  const { userId, status } = req.query;
  const filter = {};
  if (userId) filter.userId = userId;
  if (status) filter.status = status;
  const stories = await Story.find(filter).sort({ updatedAt: -1 }).limit(100);
  res.json({ stories });
}

async function getStoryById(req, res) {
  const story = await Story.findById(req.params.id);
  if (!story) return res.status(404).json({ message: 'Story not found' });
  res.json({ story });
}

async function updateStory(req, res) {
  const payload = { ...req.body };
  if (payload.blocks) payload.wordCount = getWordCount(payload.blocks);
  const story = await Story.findByIdAndUpdate(req.params.id, payload, { new: true });
  if (!story) return res.status(404).json({ message: 'Story not found' });
  res.json({ story });
}

async function deleteStory(req, res) {
  const story = await Story.findByIdAndDelete(req.params.id);
  if (!story) return res.status(404).json({ message: 'Story not found' });
  res.status(204).send();
}

module.exports = { createStory, getStories, getStoryById, updateStory, deleteStory };
