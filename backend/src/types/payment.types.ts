
export type PaymentStatus =
    | "pending"
    | "paid"
    | "failed";

export type PaymentMethod =
    | "card"
    | "eft"
    | "cash";

export interface Payment {
    id: number;
    order_id: number;
    amount: number;
    payment_method: PaymentMethod;
    payment_status: PaymentStatus;
    transaction_reference: string | null;
    paid_at: Date | null;
    created_at: Date;
}

export type NewPayment = Omit<
    Payment,
    "id" | "created_at" | "paid_at" | "transaction_reference"
> & {
    transaction_reference?: string | null;
};
