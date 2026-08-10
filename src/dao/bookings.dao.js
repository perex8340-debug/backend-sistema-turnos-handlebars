const mongoose = require('mongoose');
const Booking = require('../models/booking.model');

class BookingsDAO {
  async getAll() {
    return Booking.find().populate('services.service').lean();
  }

  async create(data) {
    const newBooking = await Booking.create(data);
    return newBooking.toObject();
  }

  async getById(id) {
    if (!mongoose.isValidObjectId(id)) return null;
    return Booking.findById(id).populate('services.service').lean();
  }

  async update(id, data) {
    if (!mongoose.isValidObjectId(id)) return null;
    return Booking.findByIdAndUpdate(id, data, { new: true })
      .populate('services.service')
      .lean();
  }
}

module.exports = new BookingsDAO();
