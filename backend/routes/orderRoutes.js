const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

// =========================
// CREATE ORDER
// =========================
router.post("/", async (req, res) => {
  try {
    const {
      user,
      items,
      totalAmount,
      deliveryAddress,
      phone
    } = req.body;

    if (
      !user ||
      !items ||
      items.length === 0 ||
      !totalAmount ||
      !deliveryAddress ||
      !phone
    ) {
      return res.status(400).json({
        message: "All order details are required"
      });
    }

    const order = await Order.create({
      user,
      items,
      totalAmount,
      deliveryAddress,
      phone
    });

    res.status(201).json({
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to place order",
      error: error.message
    });
  }
});

// =========================
// GET USER ORDERS
// =========================
router.get("/user/:userId", async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.params.userId
    })
      .populate("items.food")
      .sort({
        createdAt: -1
      });

    res.json(orders);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message
    });
  }
});

// =========================
// GET SINGLE ORDER
// =========================
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("items.food")
      .populate("user");

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json(order);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch order",
      error: error.message
    });
  }
});

// =========================
// UPDATE ORDER STATUS
// =========================
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json({
      message: "Order status updated",
      order
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update order status",
      error: error.message
    });
  }
});

module.exports = router;