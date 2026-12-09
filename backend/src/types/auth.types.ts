export type User = "customer" | "admin" | "staff";

export interface AuthUser {
    id: number;
    name: string;
    surname: string;
    email: string;
    password: string;
    contact_number: number;
    address: string;
    role: User;
    created_at: Date;
    updated_at: Date;
}

export type NewUser = Omit<AuthUser, "id" | "created_at" | "updated_at">;