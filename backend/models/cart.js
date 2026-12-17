const mongoose = require("mongoose");

// =====================================================
// CART ITEM SCHEMA
// =====================================================

const cartItemSchema = new mongoose.Schema(
  {
    foodId: {
      type: String,
      required: true
    },

    name: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true
    },

    restaurant: {
      type: String,
      required: true
    },

    rating: {
      type: Number,
      default: 0
    },

    image: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    }
  }
);


// =====================================================
// CART SCHEMA
// =====================================================

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    items: [cartItemSchema]
  },
  {
    timestamps: true
  }
);


// =====================================================
// EXPORT
// =====================================================

module.exports = mongoose.model("Cart", cartSchema);