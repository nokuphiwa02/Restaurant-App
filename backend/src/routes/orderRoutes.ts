
import { Router } from "express";

import {
    createOrderController,
    getAllOrdersController,
    getOrderByIdController,
    getOrdersByUserController,
    updateOrderController,
    deleteOrderController
} from "../controllers/orderControllers";

const router = Router();

router.post("/orders", createOrderController);
router.get("/orders", getAllOrdersController);
router.get("/orders/user/:userId", getOrdersByUserController);
router.get("/orders/:id", getOrderByIdController);
router.put("/orders/:id", updateOrderController);
router.delete("/orders/:id", deleteOrderController);

export default router;
