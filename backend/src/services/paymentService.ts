
import { query } from "../config/database";
import { Payment, NewPayment } from "../types/payment.types";

// CREATE PAYMENT
export const createPayment = async (
    paymentData: NewPayment
): Promise<Payment> => {
    const {
        order_id,
        amount,
        payment_method,
        payment_status,
        transaction_reference
    } = paymentData;

    const result = await query(
        `INSERT INTO payments
        (order_id, amount, payment_method, payment_status, transaction_reference)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [
            order_id,
            amount,
            payment_method,
            payment_status,
            transaction_reference ?? null
        ]
    );

    return result.rows[0];
};

// GET ALL PAYMENTS
export const getAllPayments = async (): Promise<Payment[]> => {
    const result = await query(
        `SELECT * FROM payments ORDER BY id DESC`
    );

    return result.rows;
};

// GET PAYMENT BY ID
export const getPaymentById = async (
    id: number
): Promise<Payment | null> => {
    const result = await query(
        `SELECT * FROM payments WHERE id = $1`,
        [id]
    );

    return result.rows[0] || null;
};

// GET PAYMENTS BY ORDER
export const getPaymentsByOrder = async (
    orderId: number
): Promise<Payment[]> => {
    const result = await query(
        `SELECT * FROM payments
         WHERE order_id = $1
         ORDER BY created_at DESC`,
        [orderId]
    );

    return result.rows;
};

// UPDATE PAYMENT
export const updatePayment = async (
    id: number,
    paymentData: Partial<NewPayment>
): Promise<Payment | null> => {
    const {
        order_id,
        amount,
        payment_method,
        payment_status,
        transaction_reference
    } = paymentData;

    const result = await query(
        `UPDATE payments
         SET order_id = COALESCE($2, order_id),
             amount = COALESCE($3, amount),
             payment_method = COALESCE($4, payment_method),
             payment_status = COALESCE($5, payment_status),
             transaction_reference = COALESCE($6, transaction_reference),
             paid_at = CASE
                 WHEN $5 = 'paid' AND payment_status <> 'paid'
                 THEN CURRENT_TIMESTAMP
                 ELSE paid_at
             END
         WHERE id = $1
         RETURNING *`,
        [
            id,
            order_id ?? null,
            amount ?? null,
            payment_method ?? null,
            payment_status ?? null,
            transaction_reference ?? null
        ]
    );

    return result.rows[0] || null;
};

// DELETE PAYMENT
export const deletePayment = async (
    id: number
): Promise<Payment | null> => {
    const result = await query(
        `DELETE FROM payments
         WHERE id = $1
         RETURNING *`,
        [id]
    );

    return result.rows[0] || null;
};
