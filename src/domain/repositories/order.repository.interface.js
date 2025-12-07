/**
 * Abstract class for Order repository.
 * Defines the contract that all concrete repositories must implement.
 */
class OrderRepository {
  constructor() {
    if (new.target === OrderRepository) {
      throw new Error("OrderRepository is an abstract class and cannot be instantiated");
    }
  }

  /**
   * Return all orders
   */
  async getAll() {
    throw new Error("Method 'getAll()' is not implemented in subclass");
  }

  /**
   * Return order by ID
   * @param {string|number} id
   */
  async getById(id) {
    throw new Error("Method 'getById(id)' is not implemented in subclass");
  }

  /**
   * Create a new order
   * @param {Object} order
   */
  async create(order) {
    throw new Error("Method 'create(order)' is not implemented in subclass");
  }

  /**
   * Update an order by ID
   * @param {string|number} id
   * @param {Object} order
   */
  async update(id, order) {
    throw new Error("Method 'update(id, order)' is not implemented in subclass");
  }

  /**
   * Delete an order by ID
   * @param {string|number} id
   */
  async delete(id) {
    throw new Error("Method 'delete(id)' is not implemented in subclass");
  }
}

module.exports = OrderRepository;
