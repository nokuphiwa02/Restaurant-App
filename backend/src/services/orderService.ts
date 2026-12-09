
import { query } from "../config/database";
import { Order, NewOrder } from "../types/order.types";

// CREATE ORDER
export const createOrder = async (
    orderData: NewOrder
): Promise<Order> => {
    const {
        user_id,
        total_amount,
        status,
        delivery_address,
        payment_status
    } = orderData;

    const result = await query(
        `INSERT INTO orders
        (user_id, total_amount, status, delivery_address, payment_status)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [
            user_id,
            total_amount,
            status,
            delivery_address,
            payment_status
        ]
    );

    return result.rows[0];
};

// GET ALL ORDERS
export const getAllOrders = async (): Promise<Order[]> => {
    const result = await query(
        `SELECT * FROM orders ORDER BY id DESC`
    );

    return result.rows;
};

// GET ORDER BY ID
export const getOrderById = async (
    id: number
): Promise<Order | null> => {
    const result = await query(
        `SELECT * FROM orders WHERE id = $1`,
        [id]
    );

    return result.rows[0] || null;
};

// GET ORDERS BY USER
export const getOrdersByUser = async (
    userId: number
): Promise<Order[]> => {
    const result = await query(
        `SELECT * FROM orders
         WHERE user_id = $1
         ORDER BY created_at DESC`,
        [userId]
    );

    return result.rows;
};

// UPDATE ORDER
export const updateOrder = async (
    id: number,
    orderData: Partial<NewOrder>
): Promise<Order | null> => {
    const {
        user_id,
        total_amount,
        status,
        delivery_address,
        payment_status
    } = orderData;

    const result = await query(
        `UPDATE orders
         SET user_id = COALESCE($2, user_id),
             total_amount = COALESCE($3, total_amount),
             status = COALESCE($4, status),
             delivery_address = COALESCE($5, delivery_address),
             payment_status = COALESCE($6, payment_status),
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $1
         RETURNING *`,
        [
            id,
            user_id ?? null,
            total_amount ?? null,
            status ?? null,
            delivery_address ?? null,
            payment_status ?? null
        ]
    );

    return result.rows[0] || null;
};

// DELETE ORDER
export const deleteOrder = async (
    id: number
): Promise<Order | null> => {
    const result = await query(
        `DELETE FROM orders
         WHERE id = $1
         RETURNING *`,
        [id]
    );

    return result.rows[0] || null;
};

