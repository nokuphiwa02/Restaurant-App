
import { Router } from "express";

import {
    createPaymentController,
    getAllPaymentsController,
    getPaymentByIdController,
    getPaymentsByOrderController,
    updatePaymentController,
    deletePaymentController
} from "../controllers/paymentControllers";

const router = Router();

// CREATE PAYMENT
router.post("/payments", createPaymentController);

// GET ALL PAYMENTS
router.get("/payments", getAllPaymentsController);

// GET PAYMENTS BY ORDER
router.get("/payments/order/:orderId", getPaymentsByOrderController);

// GET PAYMENT BY ID
router.get("/payments/:id", getPaymentByIdController);

// UPDATE PAYMENT
router.put("/payments/:id", updatePaymentController);

// DELETE PAYMENT
router.delete("/payments/:id", deletePaymentController);

export default router;
