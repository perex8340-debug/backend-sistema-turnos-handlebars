const BookingsService = require('../services/bookings.service');

const createBooking = async (req, res) => {
  try {
    const { user, date, time } = req.body;
    if (!user || !date || !time) {
      return res.status(400).json({ error: 'user, date y time son obligatorios' });
    }
    const newBooking = await BookingsService.createBooking({ user, date, time });
    res.status(201).json(newBooking);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

const getBookingById = async (req, res) => {
  try {
    res.status(200).json(await BookingsService.getBookingById(req.params.bid));
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

const addServiceToBooking = async (req, res) => {
  try {
    const booking = await BookingsService.addServiceToBooking(
      req.params.bid,
      req.params.sid
    );
    res.status(200).json(booking);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

module.exports = {
  createBooking,
  getBookingById,
  addServiceToBooking,
};
