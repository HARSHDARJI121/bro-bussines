const Item = require("../models/index").Item;

// Middleware to validate request body
const validateItem = (req, res, next) => {
  const { name, description, price, countInStock, image } = req.body;
  if (!name || !description || !price || countInStock === undefined || !image) {
    return res.status(400).json({ message: "Missing required fields: name, description, price, countInStock, and image are mandatory" });
  }
  if (price < 0 || countInStock < 0) {
    return res.status(400).json({ message: "Price and countInStock cannot be negative" });
  }
  next();
};

// Get all items
exports.getItems = async (req, res) => {
  try {
    const items = await Item.find();
    if (!items.length) {
      return res.status(404).json({ message: "No items found" });
    }
    res.status(200).json(items);
  } catch (error) {
    console.error("Error fetching items:", error); // Log error for debugging
    res.status(500).json({ message: "Server error while fetching items", error: error.message });
  }
};

// Create a new item
exports.createItem = [
  validateItem, // Apply validation middleware
  async (req, res) => {
    const item = new Item(req.body);
    try {
      const savedItem = await item.save();
      res.status(201).json(savedItem);
    } catch (error) {
      console.error("Error creating item:", error);
      if (error.name === "ValidationError") {
        return res.status(400).json({ message: "Validation error", details: error.errors });
      }
      res.status(400).json({ message: "Error creating item", error: error.message });
    }
  }
];