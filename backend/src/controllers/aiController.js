const { PROMPTS } = require('../services/ai/prompts');
const { callHuggingFace } = require('../services/ai/aiService');

async function continueStory(req, res) {
  const result = await callHuggingFace(PROMPTS.continueStory(req.body.content || ''));
  res.json({ result });
}

async function improveWriting(req, res) {
  const result = await callHuggingFace(PROMPTS.improveWriting(req.body.content || ''));
  res.json({ result });
}

async function changeTone(req, res) {
  const result = await callHuggingFace(PROMPTS.changeTone(req.body.content || '', req.body.tone || 'neutral'));
  res.json({ result });
}

async function generateIdea(req, res) {
  const result = await callHuggingFace(PROMPTS.generateIdea(req.body.prompt || 'short story idea'));
  res.json({ result });
}

module.exports = { continueStory, improveWriting, changeTone, generateIdea };
