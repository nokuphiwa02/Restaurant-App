import { pool } from "../config/database";
import { Restaurant, NewRestaurant } from "../types/restaurant.types";

// CREATE RESTAURANT
export const createRestaurant = async (
    restaurant: NewRestaurant
): Promise<Restaurant> => {
    const {
        name,
        description,
        address,
        contact_number,
        email,
        image_url,
        is_active
    } = restaurant;

    const result = await pool.query(
        `INSERT INTO restaurants
        (name, description, address, contact_number, email, image_url, is_active)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *`,
        [name, description, address, contact_number, email, image_url, is_active]
    );

    return result.rows[0];
};

// GET ALL RESTAURANTS
export const getAllRestaurants = async (): Promise<Restaurant[]> => {
    const result = await pool.query(
        "SELECT * FROM restaurants ORDER BY id DESC"
    );

    return result.rows;
};

// GET RESTAURANT BY ID
export const getRestaurantById = async (
    id: number
): Promise<Restaurant | null> => {
    const result = await pool.query(
        "SELECT * FROM restaurants WHERE id = $1",
        [id]
    );

    return result.rows[0] || null;
};

// UPDATE RESTAURANT
export const updateRestaurant = async (
    id: number,
    restaurant: Partial<NewRestaurant>
): Promise<Restaurant | null> => {
    const {
        name,
        description,
        address,
        contact_number,
        email,
        image_url,
        is_active
    } = restaurant;

    const result = await pool.query(
        `UPDATE restaurants
        SET name = COALESCE($1, name),
            description = COALESCE($2, description),
            address = COALESCE($3, address),
            contact_number = COALESCE($4, contact_number),
            email = COALESCE($5, email),
            image_url = COALESCE($6, image_url),
            is_active = COALESCE($7, is_active)
        WHERE id = $8
        RETURNING *`,
        [name, description, address, contact_number, email, image_url, is_active, id]
    );

    return result.rows[0] || null;
};

// DELETE RESTAURANT
export const deleteRestaurant = async (
    id: number
): Promise<boolean> => {
    const result = await pool.query(
        "DELETE FROM restaurants WHERE id = $1",
        [id]
    );

    return (result.rowCount ?? 0) > 0;
};