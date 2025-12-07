class Order {
  constructor(
    id,
    customerName,
    items = [],
    paymentType,
    createdAt,
    updatedAt
  ) {
    this.id = id;
    this.customerName = customerName;

    this.items = Array.isArray(items)
      ? items.map(item => {
          const price = Number(item.price) || 0;
          const quantity = Number(item.quantity || item.cantidad) || 0;
          const discount = Number(item.discount || item.descuento) || 0;

          // Cálculo del total por ítem (subtotal menos descuento)
          const totalItem = price * quantity - discount;

          return {
            productId: item.productId || null,
            producto: item.producto || item.name || "",
            descripcion: item.descripcion || "",
            cantidad: quantity,
            precio: price,
            descuento: discount,
            totalItem,
          };
        })
      : [];

    // Total general de la orden
    this.total = this.items.reduce((sum, item) => sum + item.totalItem, 0);

    this.paymentType = paymentType;

    this.createdAt = createdAt || new Date();
    this.updatedAt = updatedAt || new Date();
  }
}

module.exports = Order;

