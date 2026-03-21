const mongoose = require('mongoose');
const { mongoUri } = require('./env');

async function connectDb() {
  if (!mongoUri) {
    throw new Error('MONGODB_URI is missing. Add it to backend/.env');
  }
  await mongoose.connect(mongoUri);
}

module.exports = { connectDb };
