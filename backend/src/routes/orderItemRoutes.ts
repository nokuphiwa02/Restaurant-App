import { Router } from "express";

import {
    createOrderItemController,
    getAllOrderItemsController,
    getOrderItemByIdController,
    getOrderItemsByOrderController,
    updateOrderItemController,
    deleteOrderItemController
} from "../controllers/orderItemControllers";

const router = Router();

// CREATE ORDER ITEM
router.post("/order-items", createOrderItemController);

// GET ALL ORDER ITEMS
router.get("/order-items", getAllOrderItemsController);

// GET ORDER ITEMS BY ORDER
router.get("/order-items/order/:orderId", getOrderItemsByOrderController);

// GET ORDER ITEM BY ID
router.get("/order-items/:id", getOrderItemByIdController);

// UPDATE ORDER ITEM
router.put("/order-items/:id", updateOrderItemController);

// DELETE ORDER ITEM
router.delete("/order-items/:id", deleteOrderItemController);

export default router;