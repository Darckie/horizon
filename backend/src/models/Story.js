const mongoose = require('mongoose');

const contentBlockSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    type: { type: String, enum: ['text', 'image'], required: true },
    text: { type: String, default: '' },
    url: { type: String, default: '' },
    alt: { type: String, default: '' },
    credit: { type: String, default: '' },
  },
  { _id: false }
);

const storySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    tags: [{ type: String }],
    coverImage: { type: String, default: '' },
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
    blocks: { type: [contentBlockSchema], default: [] },
    wordCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Story', storySchema);
