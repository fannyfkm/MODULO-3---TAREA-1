const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    producto: {
      type: String,
      required: true,
      trim: true,
    },

    descripcion: {
      type: String,
      default: "",
      trim: true,
    },

    cantidad: {
      type: Number,
      required: true,
      min: 1,
    },

    precio: {
      type: Number,
      required: true,
      min: 0,
    },

    descuento: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalItem: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true,
    },

    items: {
      type: [itemSchema],
      validate: {
        validator: (v) => v.length > 0,
        message: "La orden debe tener al menos un item.",
      },
    },

    total: {
      type: Number,
      required: true,
      min: 0,
    },

    paymentType: {
      type: String,
      enum: ["efectivo", "tarjeta", "transferencia", "QR"],
      default: "efectivo",
    },
  },
  { timestamps: true }
);

/**
 * Pre-save hook
 * Calcula totalItem y total automáticamente
 */
orderSchema.pre("validate", function (next) {
  if (!this.items) return next();

  this.items = this.items.map((item) => {
    const precio = Number(item.precio) || 0;
    const cantidad = Number(item.cantidad) || 0;
    const descuento = Number(item.descuento) || 0;

    item.totalItem = precio * cantidad - descuento;

    return item;
  });

  this.total = this.items.reduce((sum, i) => sum + i.totalItem, 0);

  next();
});

module.exports = mongoose.model("Order", orderSchema);
