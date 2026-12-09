import { Request, Response } from "express";

import {
    createOrderItem,
    getAllOrderItems,
    getOrderItemById,
    getOrderItemsByOrder,
    updateOrderItem,
    deleteOrderItem
} from "../services/orderItemServices";

// CREATE ORDER ITEM
export const createOrderItemController = async (
    req: Request,
    res: Response
) => {
    try {
        const orderItem = await createOrderItem(req.body);

        res.status(201).json({
            message: "Order item created successfully",
            data: orderItem
        });
    } catch (error) {
        console.error("Error creating order item:", error);

        res.status(500).json({
            message: "Failed to create order item"
        });
    }
};

// GET ALL ORDER ITEMS
export const getAllOrderItemsController = async (
    req: Request,
    res: Response
) => {
    try {
        const orderItems = await getAllOrderItems();

        res.status(200).json({
            data: orderItems
        });
    } catch (error) {
        console.error("Error fetching order items:", error);

        res.status(500).json({
            message: "Failed to fetch order items"
        });
    }
};

// GET ORDER ITEM BY ID
export const getOrderItemByIdController = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        const orderItem = await getOrderItemById(id);

        if (!orderItem) {
            res.status(404).json({
                message: "Order item not found"
            });
            return;
        }

        res.status(200).json({
            data: orderItem
        });
    } catch (error) {
        console.error("Error fetching order item:", error);

        res.status(500).json({
            message: "Failed to fetch order item"
        });
    }
};

// GET ORDER ITEMS BY ORDER
export const getOrderItemsByOrderController = async (
    req: Request,
    res: Response
) => {
    try {
        const orderId = Number(req.params.orderId);

        const orderItems = await getOrderItemsByOrder(orderId);

        res.status(200).json({
            data: orderItems
        });
    } catch (error) {
        console.error("Error fetching order items by order:", error);

        res.status(500).json({
            message: "Failed to fetch order items"
        });
    }
};

// UPDATE ORDER ITEM
export const updateOrderItemController = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        const orderItem = await updateOrderItem(id, req.body);

        if (!orderItem) {
            res.status(404).json({
                message: "Order item not found"
            });
            return;
        }

        res.status(200).json({
            message: "Order item updated successfully",
            data: orderItem
        });
    } catch (error) {
        console.error("Error updating order item:", error);

        res.status(500).json({
            message: "Failed to update order item"
        });
    }
};

// DELETE ORDER ITEM
export const deleteOrderItemController = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        const deleted = await deleteOrderItem(id);

        if (!deleted) {
            res.status(404).json({
                message: "Order item not found"
            });
            return;
        }

        res.status(200).json({
            message: "Order item deleted successfully"
        });
    } catch (error) {
        console.error("Error deleting order item:", error);

        res.status(500).json({
            message: "Failed to delete order item"
        });
    }
};