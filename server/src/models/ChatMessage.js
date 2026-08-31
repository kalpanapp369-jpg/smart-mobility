const mongoose = require('mongoose');

const MESSAGE_ROLES = ['user', 'assistant'];

const chatMessageSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, required: true, enum: MESSAGE_ROLES },
    content: { type: String, required: true, trim: true, maxlength: 8000 },
  },
  { timestamps: true }
);

chatMessageSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('ChatMessage', chatMessageSchema);
