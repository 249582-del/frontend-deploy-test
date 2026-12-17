const express = require("express");
const Cart = require("../models/cart");

const router = express.Router();


// =====================================================
// GET CART
// GET /api/cart/:userId
// =====================================================

router.get("/:userId", async (req, res) => {

  try {

    let cart = await Cart.findOne({
      user: req.params.userId
    });

    if (!cart) {

      cart = await Cart.create({
        user: req.params.userId,
        items: []
      });

    }

    res.json(cart);

  } catch (error) {

    console.error(
      "GET CART ERROR:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch cart",
      error: error.message
    });

  }

});


// =====================================================
// ADD TO CART
// POST /api/cart/:userId
// =====================================================

router.post("/:userId", async (req, res) => {

  try {

    const {
      foodId,
      name,
      category,
      price,
      restaurant,
      rating,
      image,
      description,
      quantity
    } = req.body;


    // Check required fields

    if (
      foodId === undefined ||
      foodId === null ||
      !name ||
      !category ||
      price === undefined ||
      !restaurant ||
      !image ||
      !description
    ) {

      return res.status(400).json({
        message: "Complete food information is required"
      });

    }


    // Find user's cart

    let cart = await Cart.findOne({
      user: req.params.userId
    });


    // Create cart if it does not exist

    if (!cart) {

      cart = new Cart({
        user: req.params.userId,
        items: []
      });

    }


    // Convert food ID to string

    const foodIdString = String(foodId);


    // Check whether food already exists

    const existingItem = cart.items.find(
      (item) =>
        String(item.foodId) === foodIdString
    );


    // If food already exists,
    // increase quantity

    if (existingItem) {

      existingItem.quantity +=
        Number(quantity) || 1;

    }


    // Otherwise add new food

    else {

      cart.items.push({

        foodId: foodIdString,

        name,

        category,

        price: Number(price),

        restaurant,

        rating: Number(rating) || 0,

        image,

        description,

        quantity:
          Number(quantity) || 1

      });

    }


    // Save cart

    await cart.save();


    console.log(
      "CART SAVED:",
      cart
    );


    res.status(200).json({

      message: "Item added to cart",

      cart

    });

  } catch (error) {

    console.error(
      "ADD TO CART ERROR:",
      error
    );

    res.status(500).json({

      message: "Failed to add item",

      error: error.message

    });

  }

});


// =====================================================
// UPDATE QUANTITY
// PUT /api/cart/:userId/:foodId
// =====================================================

router.put("/:userId/:foodId", async (req, res) => {

  try {

    const { quantity } = req.body;


    if (
      quantity === undefined ||
      Number(quantity) < 1
    ) {

      return res.status(400).json({
        message: "Quantity must be at least 1"
      });

    }


    const cart = await Cart.findOne({
      user: req.params.userId
    });


    if (!cart) {

      return res.status(404).json({
        message: "Cart not found"
      });

    }


    const item = cart.items.find(
      (item) =>
        String(item.foodId) ===
        String(req.params.foodId)
    );


    if (!item) {

      return res.status(404).json({
        message: "Food not found in cart"
      });

    }


    item.quantity = Number(quantity);


    await cart.save();


    res.json({

      message: "Quantity updated",

      cart

    });

  } catch (error) {

    console.error(
      "UPDATE CART ERROR:",
      error
    );

    res.status(500).json({

      message: "Failed to update quantity",

      error: error.message

    });

  }

});


// =====================================================
// REMOVE ITEM
// DELETE /api/cart/:userId/:foodId
// =====================================================

router.delete(
  "/:userId/:foodId",
  async (req, res) => {

    try {

      const {
        userId,
        foodId
      } = req.params;


      const cart = await Cart.findOne({
        user: userId
      });


      if (!cart) {

        return res.status(404).json({
          message: "Cart not found"
        });

      }


      const requestedFoodId =
        String(foodId);


      const itemExists =
        cart.items.some(
          (item) =>
            String(item.foodId) ===
            requestedFoodId
        );


      if (!itemExists) {

        return res.status(404).json({

          message:
            "Food not found in cart",

          foodId:
            requestedFoodId

        });

      }


      cart.items =
        cart.items.filter(
          (item) =>
            String(item.foodId) !==
            requestedFoodId
        );


      await cart.save();


      res.status(200).json({

        message:
          "Item removed from cart",

        cart

      });

    } catch (error) {

      console.error(
        "REMOVE CART ERROR:",
        error
      );

      res.status(500).json({

        message:
          "Failed to remove item",

        error:
          error.message

      });

    }

  }
);


// =====================================================
// CLEAR CART
// DELETE /api/cart/:userId
// =====================================================

router.delete(
  "/:userId",
  async (req, res) => {

    try {

      const cart = await Cart.findOne({
        user: req.params.userId
      });


      if (!cart) {

        return res.status(404).json({
          message: "Cart not found"
        });

      }


      cart.items = [];


      await cart.save();


      res.json({

        message:
          "Cart cleared",

        cart

      });

    } catch (error) {

      console.error(
        "CLEAR CART ERROR:",
        error
      );

      res.status(500).json({

        message:
          "Failed to clear cart",

        error:
          error.message

      });

    }

  }
);


module.exports = router;