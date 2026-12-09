
import { Request, Response } from "express";

import {
    createPayment,
    getAllPayments,
    getPaymentById,
    getPaymentsByOrder,
    updatePayment,
    deletePayment
} from "../services/paymentService";

// CREATE PAYMENT
export const createPaymentController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const payment = await createPayment(req.body);

        res.status(201).json({
            message: "Payment created successfully",
            payment
        });
    } catch (error) {
        console.error("Error creating payment:", error);
        res.status(500).json({
            message: "Failed to create payment"
        });
    }
};

// GET ALL PAYMENTS
export const getAllPaymentsController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const payments = await getAllPayments();

        res.status(200).json({ payments });
    } catch (error) {
        console.error("Error fetching payments:", error);
        res.status(500).json({
            message: "Failed to fetch payments"
        });
    }
};

// GET PAYMENT BY ID
export const getPaymentByIdController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({ message: "Invalid payment ID" });
            return;
        }

        const payment = await getPaymentById(id);

        if (!payment) {
            res.status(404).json({ message: "Payment not found" });
            return;
        }

        res.status(200).json({ payment });
    } catch (error) {
        console.error("Error fetching payment:", error);
        res.status(500).json({
            message: "Failed to fetch payment"
        });
    }
};

// GET PAYMENTS BY ORDER
export const getPaymentsByOrderController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const orderId = Number(req.params.orderId);

        if (!Number.isInteger(orderId) || orderId <= 0) {
            res.status(400).json({ message: "Invalid order ID" });
            return;
        }

        const payments = await getPaymentsByOrder(orderId);

        res.status(200).json({ payments });
    } catch (error) {
        console.error("Error fetching order payments:", error);
        res.status(500).json({
            message: "Failed to fetch order payments"
        });
    }
};

// UPDATE PAYMENT
export const updatePaymentController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({ message: "Invalid payment ID" });
            return;
        }

        const payment = await updatePayment(id, req.body);

        if (!payment) {
            res.status(404).json({ message: "Payment not found" });
            return;
        }

        res.status(200).json({
            message: "Payment updated successfully",
            payment
        });
    } catch (error) {
        console.error("Error updating payment:", error);
        res.status(500).json({
            message: "Failed to update payment"
        });
    }
};

// DELETE PAYMENT
export const deletePaymentController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({ message: "Invalid payment ID" });
            return;
        }

        const payment = await deletePayment(id);

        if (!payment) {
            res.status(404).json({ message: "Payment not found" });
            return;
        }

        res.status(200).json({
            message: "Payment deleted successfully",
            payment
        });
    } catch (error) {
        console.error("Error deleting payment:", error);
        res.status(500).json({
            message: "Failed to delete payment"
        });
    }
};
