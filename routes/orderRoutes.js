const express = require("express");

const {
    createOrder,
    getAllOrders,
    getMyOrders,
    getOrderById,
    updateOrder,
    deleteOrder
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const orderRouter = express.Router();

// Create Order - Logged-in users
orderRouter.post("/", authMiddleware, createOrder);

// Get All Orders - Admin only
orderRouter.get("/", authMiddleware, roleMiddleware("admin"), getAllOrders);

// Get My Orders - Logged-in users
orderRouter.get("/my-orders", authMiddleware, getMyOrders);

// Get Single Order - Owner or Admin
orderRouter.get("/:id", authMiddleware, getOrderById);

// Update Order - Admin only
orderRouter.put("/:id", authMiddleware, roleMiddleware("admin"), updateOrder);

// Delete Order - Admin only
orderRouter.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteOrder);

module.exports = orderRouter;