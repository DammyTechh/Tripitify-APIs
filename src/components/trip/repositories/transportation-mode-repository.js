const { AppDataSource } = require("../../../config/database");
const { trip_transportation_mode } = require("../entities/trip-transportation-mode");

class TransportationModeRepository {
  _repository = AppDataSource.getRepository(trip_transportation_mode);

  async findAll() {
    return await this._repository.find({
      order: { created_at: "ASC" },
    });
  }

  async findById(id) {
    return await this._repository.findOneBy({ id });
  }

  async findByName(name) {
    return await this._repository.findOneBy({ name });
  }
}

module.exports = new TransportationModeRepository();
