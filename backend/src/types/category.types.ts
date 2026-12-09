export interface Category {
    id: number;
    name: string;
    description: string;
    image_url: string;
    created_at: Date;
}

export type NewCategory = Omit<Category, "id" | "created_at">;