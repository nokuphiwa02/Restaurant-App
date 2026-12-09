export interface OrderItem {
    id: number;
    order_id: number;
    food_item_id: number;
    quantity: number;
    unit_price: number;
    subtotal: number;
    created_at: Date;
}

export type NewOrderItem = Omit<
    OrderItem,
    "id" | "created_at"
>;