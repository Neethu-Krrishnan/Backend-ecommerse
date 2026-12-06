const express = require("express");

const {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProducts
} = require("../controllers/productController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const productRouter = express.Router();

// Create Product - Admin only
productRouter.post("/", authMiddleware, roleMiddleware("admin"), createProduct);

// Get All Products - Public
productRouter.get("/", getAllProducts);
productRouter.get("/search", searchProducts);
// Get Single Product - Public
productRouter.get("/:id", getProductById);

// Update Product - Admin only
productRouter.put("/:id", authMiddleware, roleMiddleware("admin"), updateProduct);

// Delete Product - Admin only
productRouter.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteProduct);

module.exports = productRouter;