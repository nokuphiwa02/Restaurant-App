
export interface FoodItem {
    id: number;
    category_id: number;
    name: string;
    description: string;
    price: number;
    image_url: string;
    is_available: boolean;
    created_at: Date;
}

export type NewFoodItem = Omit<FoodItem, "id" | "created_at">;
