const BookingsDAO = require('../dao/bookings.dao');

class BookingsRepository {
  async getAll() {
    return BookingsDAO.getAll();
  }

  async create(data) {
    return BookingsDAO.create(data);
  }

  async getById(id) {
    return BookingsDAO.getById(id);
  }

  async update(id, data) {
    return BookingsDAO.update(id, data);
  }
}

module.exports = new BookingsRepository();
