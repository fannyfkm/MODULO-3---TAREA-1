class OrderController {
  constructor(orderService) {
    this.orderService = orderService;
  }

  getAll = async (req, res) => {
    try {
      const orders = await this.orderService.getAllOrders();
      res.status(200).json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  getById = async (req, res) => {
    try {
      const { id } = req.params;
      const order = await this.orderService.getOrderById(id);

      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      res.status(200).json(order);
    } catch (error) {
      console.error("Error fetching order by id:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  create = async (req, res) => {
    try {
      const { customerName, items, paymentType } = req.body;

      // Validación básica antes de llegar al service
      if (!customerName || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
          message: "customerName e items son obligatorios",
        });
      }

      const order = await this.orderService.createOrder(req.body);
      res.status(201).json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  update = async (req, res) => {
    try {
      const { id } = req.params;
      const updated = await this.orderService.updateOrder(id, req.body);

      if (!updated) {
        return res.status(404).json({ message: "Order not found" });
      }

      res.status(200).json(updated);
    } catch (error) {
      console.error("Error updating order:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  delete = async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await this.orderService.deleteOrder(id);

      if (!deleted) {
        return res.status(404).json({ message: "Order not found" });
      }

      res.status(204).send();
    } catch (error) {
      console.error("Error deleting order:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };
}

module.exports = OrderController;
