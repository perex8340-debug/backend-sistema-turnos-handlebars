const { Schema, model } = require('mongoose');

const serviceSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  category: { type: String, default: 'General' },
  price: { type: Number, required: true },
  duration: { type: Number, required: true },
  available: { type: Boolean, default: true },
});

module.exports = model('Service', serviceSchema);
