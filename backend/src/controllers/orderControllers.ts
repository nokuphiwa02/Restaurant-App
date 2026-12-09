
import { Request, Response } from "express";

import {
    createOrder,
    getAllOrders,
    getOrderById,
    getOrdersByUser,
    updateOrder,
    deleteOrder
} from "../services/orderService";

// CREATE ORDER
export const createOrderController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const order = await createOrder(req.body);

        res.status(201).json({
            message: "Order created successfully",
            order
        });
    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).json({
            message: "Failed to create order"
        });
    }
};

// GET ALL ORDERS
export const getAllOrdersController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const orders = await getAllOrders();

        res.status(200).json({ orders });
    } catch (error) {
        console.error("Error fetching orders:", error);
        res.status(500).json({
            message: "Failed to fetch orders"
        });
    }
};

// GET ORDER BY ID
export const getOrderByIdController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({ message: "Invalid order ID" });
            return;
        }

        const order = await getOrderById(id);

        if (!order) {
            res.status(404).json({ message: "Order not found" });
            return;
        }

        res.status(200).json({ order });
    } catch (error) {
        console.error("Error fetching order:", error);
        res.status(500).json({
            message: "Failed to fetch order"
        });
    }
};

// GET ORDERS BY USER
export const getOrdersByUserController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const userId = Number(req.params.userId);

        if (!Number.isInteger(userId) || userId <= 0) {
            res.status(400).json({ message: "Invalid user ID" });
            return;
        }

        const orders = await getOrdersByUser(userId);

        res.status(200).json({ orders });
    } catch (error) {
        console.error("Error fetching user orders:", error);
        res.status(500).json({
            message: "Failed to fetch user orders"
        });
    }
};

// UPDATE ORDER
export const updateOrderController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({ message: "Invalid order ID" });
            return;
        }

        const order = await updateOrder(id, req.body);

        if (!order) {
            res.status(404).json({ message: "Order not found" });
            return;
        }

        res.status(200).json({
            message: "Order updated successfully",
            order
        });
    } catch (error) {
        console.error("Error updating order:", error);
        res.status(500).json({
            message: "Failed to update order"
        });
    }
};

// DELETE ORDER
export const deleteOrderController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({ message: "Invalid order ID" });
            return;
        }

        const order = await deleteOrder(id);

        if (!order) {
            res.status(404).json({ message: "Order not found" });
            return;
        }

        res.status(200).json({
            message: "Order deleted successfully",
            order
        });
    } catch (error) {
        console.error("Error deleting order:", error);
        res.status(500).json({
            message: "Failed to delete order"
        });
    }
};
