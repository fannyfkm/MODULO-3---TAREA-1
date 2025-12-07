const Order = require("../../domain/entities/order.entity");

class OrderService {
  constructor(orderRepository) {
    this.orderRepository = orderRepository;
  }

  // Métodos públicos
  async getAllOrders() {
    return await this.orderRepository.getAll();
  }

  async getOrderById(id) {
    return await this.orderRepository.getById(id);
  }

  async createOrder(orderData) {
    const processedData = this._calculateOrderTotals(orderData);

    const orderEntity = new Order(
      null,
      processedData.customerName,
      processedData.items,
      processedData.total,
      processedData.paymentType
    );

    return await this.orderRepository.create(orderEntity);
  }

  async updateOrder(id, orderData) {
    const processedData = this._calculateOrderTotals(orderData);

    const orderEntity = new Order(
      id,
      processedData.customerName,
      processedData.items,
      processedData.total,
      processedData.paymentType
    );

    return await this.orderRepository.update(id, orderEntity);
  }

  async deleteOrder(id) {
    return await this.orderRepository.delete(id);
  }

  // Método privado para evitar duplicación
  _calculateOrderTotals(orderData) {
    let total = 0;

    const items = orderData.items.map((item) => {
      const subtotal = item.price * item.quantity;
      total += subtotal;

      return { ...item, subtotal };
    });

    return { ...orderData, items, total };
  }
}

module.exports = OrderService;
