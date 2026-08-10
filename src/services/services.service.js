const ServicesRepository = require('../repositories/services.repository');

const notFoundError = (message) => {
  const error = new Error(message);
  error.status = 404;
  return error;
};

class ServicesService {
  async getServices() {
    return ServicesRepository.getAll();
  }

  async getServiceById(id) {
    const service = await ServicesRepository.getById(id);
    if (!service) throw notFoundError('Servicio no encontrado');
    return service;
  }

  async createService(data) {
    return ServicesRepository.create(data);
  }

  async updateService(id, data) {
    const updatedService = await ServicesRepository.update(id, data);
    if (!updatedService) throw notFoundError('Servicio no encontrado');
    return updatedService;
  }

  async deleteService(id) {
    const deletedService = await ServicesRepository.delete(id);
    if (!deletedService) throw notFoundError('Servicio no encontrado');
    return deletedService;
  }
}

module.exports = new ServicesService();
