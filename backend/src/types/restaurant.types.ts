export interface Restaurant {
    id: number;
    name: string;
    description: string;
    address: string;
    contact_number: string;
    email: string;
    image_url: string;
    is_active: boolean;
    created_at: Date;
}

export type NewRestaurant = Omit<
    Restaurant,
    "id" | "created_at"
>;