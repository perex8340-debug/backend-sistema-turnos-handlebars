const { Schema, model } = require('mongoose');

const messageSchema = new Schema({
  user: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = model('Message', messageSchema);
