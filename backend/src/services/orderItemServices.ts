import { pool } from "../config/database";
import { OrderItem, NewOrderItem } from "../types/orderItem.types";

// CREATE ORDER ITEM
export const createOrderItem = async (
    orderItem: NewOrderItem
): Promise<OrderItem> => {
    const { order_id, food_item_id, quantity, unit_price, subtotal } = orderItem;

    const result = await pool.query(
        `INSERT INTO order_items
        (order_id, food_item_id, quantity, unit_price, subtotal)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [order_id, food_item_id, quantity, unit_price, subtotal]
    );

    return result.rows[0];
};

// GET ALL ORDER ITEMS
export const getAllOrderItems = async (): Promise<OrderItem[]> => {
    const result = await pool.query(
        "SELECT * FROM order_items ORDER BY id DESC"
    );

    return result.rows;
};

// GET ORDER ITEM BY ID
export const getOrderItemById = async (
    id: number
): Promise<OrderItem | null> => {
    const result = await pool.query(
        "SELECT * FROM order_items WHERE id = $1",
        [id]
    );

    return result.rows[0] || null;
};

// GET ORDER ITEMS BY ORDER ID
export const getOrderItemsByOrder = async (
    orderId: number
): Promise<OrderItem[]> => {
    const result = await pool.query(
        "SELECT * FROM order_items WHERE order_id = $1",
        [orderId]
    );

    return result.rows;
};

// UPDATE ORDER ITEM
export const updateOrderItem = async (
    id: number,
    orderItem: Partial<NewOrderItem>
): Promise<OrderItem | null> => {
    const { quantity, unit_price, subtotal } = orderItem;

    const result = await pool.query(
        `UPDATE order_items
        SET quantity = COALESCE($1, quantity),
            unit_price = COALESCE($2, unit_price),
            subtotal = COALESCE($3, subtotal)
        WHERE id = $4
        RETURNING *`,
        [quantity, unit_price, subtotal, id]
    );

    return result.rows[0] || null;
};

// DELETE ORDER ITEM
export const deleteOrderItem = async (
    id: number
): Promise<boolean> => {
    const result = await pool.query(
        "DELETE FROM order_items WHERE id = $1",
        [id]
    );

    return (result.rowCount ?? 0) > 0;
};