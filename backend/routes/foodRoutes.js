const express = require("express");
const Food = require("../models/food");

const router = express.Router();

// =========================
// GET ALL FOODS
// =========================
router.get("/", async (req, res) => {
  try {
    const foods = await Food.find();

    res.json(foods);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch foods",
      error: error.message
    });
  }
});

// =========================
// GET SINGLE FOOD
// =========================
router.get("/:id", async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        message: "Food not found"
      });
    }

    res.json(food);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch food",
      error: error.message
    });
  }
});

// =========================
// ADD FOOD
// =========================
router.post("/", async (req, res) => {
  try {
    const food = await Food.create(req.body);

    res.status(201).json({
      message: "Food added successfully",
      food
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to add food",
      error: error.message
    });
  }
});
// =========================
// UPDATE FOOD
// =========================
router.put("/:id", async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!food) {
      return res.status(404).json({
        message: "Food not found"
      });
    }

    res.json({
      message: "Food updated successfully",
      food
    });

  } catch (error) {
    console.error("Update food error:", error);

    res.status(500).json({
      message: "Failed to update food",
      error: error.message
    });
  }
});
module.exports = router;