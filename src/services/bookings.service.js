const BookingsRepository = require('../repositories/bookings.repository');
const ServicesService = require('./services.service');

const notFoundError = (message) => {
  const error = new Error(message);
  error.status = 404;
  return error;
};

class BookingsService {
  async getAllBookings() {
    return BookingsRepository.getAll();
  }

  async getAvailability() {
    const services = await ServicesService.getServices();
    const bookings = await BookingsRepository.getAll();

    return services.map((service) => {
      const totalSlots = 10;
      const booked = bookings.reduce((acc, booking) => {
        const items = (booking.services || []).filter(
          (item) => String(item.service?._id ?? item.service) === String(service._id)
        );
        return acc + items.reduce((sum, item) => sum + item.quantity, 0);
      }, 0);

      return {
        name: service.name,
        price: service.price,
        totalSlots,
        booked,
        available: Math.max(totalSlots - booked, 0),
      };
    });
  }

  async createBooking(data) {
    return BookingsRepository.create(data);
  }

  async getBookingById(id) {
    const booking = await BookingsRepository.getById(id);
    if (!booking) throw notFoundError('Reserva no encontrada');
    return booking;
  }

  async addServiceToBooking(bookingId, serviceId) {
    await ServicesService.getServiceById(serviceId);

    const booking = await BookingsRepository.getById(bookingId);
    if (!booking) throw notFoundError('Reserva no encontrada');

    const services = (booking.services || []).map((item) => ({
      service: item.service?._id ?? item.service,
      quantity: item.quantity,
    }));

    const existingService = services.find(
      (item) => String(item.service) === String(serviceId)
    );

    if (existingService) {
      existingService.quantity += 1;
    } else {
      services.push({ service: serviceId, quantity: 1 });
    }

    return BookingsRepository.update(bookingId, { services });
  }
}

module.exports = new BookingsService();
