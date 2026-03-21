const dotenv = require('dotenv');

dotenv.config();

module.exports = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGODB_URI || '',
  aiProvider: process.env.AI_PROVIDER || 'huggingface',
  huggingFaceApiKey: process.env.HUGGINGFACE_API_KEY || '',
  huggingFaceModel: process.env.HUGGINGFACE_MODEL || 'google/flan-t5-large',
  pexelsApiKey: process.env.PEXELS_API_KEY || '',
};
