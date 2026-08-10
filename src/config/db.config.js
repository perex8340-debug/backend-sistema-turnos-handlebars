const mongoose = require('mongoose');
const { MONGO_URI } = require('./env.config');

const connectDB = async () => {
  if (!MONGO_URI) {
    throw new Error('MONGO_URI no está definida. Copiá .env.example a .env y configurala.');
  }
  await mongoose.connect(MONGO_URI);
  console.log('Base de datos MongoDB conectada');
};

module.exports = connectDB;
