const PROMPTS = {
  continueStory: (content) =>
    `Continue the short story in under 120 words. Keep same characters and flow.\n\nStory:\n${content}`,
  improveWriting: (content) =>
    `Improve this short story text for grammar, clarity, and readability. Keep meaning intact.\n\nText:\n${content}`,
  changeTone: (content, tone) =>
    `Rewrite this short story in a ${tone} tone while preserving core events.\n\nText:\n${content}`,
  generateIdea: (prompt) =>
    `Generate 5 short story ideas (100-1000 words) based on: ${prompt}. Return concise bullet points.`,
};

module.exports = { PROMPTS };
