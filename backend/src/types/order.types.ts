export type OrderRole = "pending" | "confirmed" | "delivered" | "cancelled";

export type PaymentStatus = "pending"  | "paid" | "failed";


export interface Order {
    id: number;
    user_id: number;
    total_amount: number;
    status: string;
    delivery_address: string;
    payment_status: string;
    created_at: Date;
    updated_at: Date;
}

export type NewOrder = Omit<Order,"id" | "created_at" | "updated_at">;
