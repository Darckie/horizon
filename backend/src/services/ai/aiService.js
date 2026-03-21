const { huggingFaceApiKey, huggingFaceModel } = require('../../config/env');

async function callHuggingFace(prompt) {
  if (!huggingFaceApiKey) {
    return `AI key missing. Fallback response:\n\n${prompt.slice(0, 240)}...`;
  }

  const response = await fetch(`https://api-inference.huggingface.co/models/${huggingFaceModel}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${huggingFaceApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ inputs: prompt }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`HuggingFace API failed: ${response.status} ${text}`);
  }

  const data = await response.json();
  if (Array.isArray(data) && data[0]?.generated_text) {
    return data[0].generated_text;
  }
  if (typeof data?.generated_text === 'string') {
    return data.generated_text;
  }
  return JSON.stringify(data);
}

module.exports = { callHuggingFace };
