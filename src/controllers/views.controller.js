const ServicesService = require('../services/services.service');
const BookingsService = require('../services/bookings.service');

const getServicesView = async (req, res) => {
  try {
    const services = await ServicesService.getServices();
    res.render('services', { title: 'Servicios', services });
  } catch (error) {
    res.status(500).render('error', { title: 'Error', error: error.message });
  }
};

const getAvailabilityView = async (req, res) => {
  try {
    const availability = await BookingsService.getAvailability();
    const bookings = await BookingsService.getAllBookings();
    res.render('availability', { title: 'Disponibilidad', availability, bookings });
  } catch (error) {
    res.status(500).render('error', { title: 'Error', error: error.message });
  }
};

module.exports = { getServicesView, getAvailabilityView };
