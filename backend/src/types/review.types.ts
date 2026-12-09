export interface Review {
    id: number;
    user_id: number;
    food_item_id: number;
    rating: number;
    comment: string | null;
    created_at: Date;
}

export type NewReview = Omit<
    Review,
    "id" | "created_at"
>;