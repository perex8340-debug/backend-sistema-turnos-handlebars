const ServicesDAO = require('../dao/services.dao');

class ServicesRepository {
  async getAll() {
    return ServicesDAO.getAll();
  }

  async getById(id) {
    return ServicesDAO.getById(id);
  }

  async create(data) {
    return ServicesDAO.create(data);
  }

  async update(id, data) {
    return ServicesDAO.update(id, data);
  }

  async delete(id) {
    return ServicesDAO.delete(id);
  }
}

module.exports = new ServicesRepository();
