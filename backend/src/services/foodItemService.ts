
import { query } from "../config/database";
import { FoodItem, NewFoodItem } from "../types/foodItem.types";

// CREATE FOOD ITEM
export const createFoodItem = async (
    foodData: NewFoodItem
): Promise<FoodItem> => {
    const {
        category_id,
        name,
        description,
        price,
        image_url,
        is_available
    } = foodData;

    const result = await query(
        `INSERT INTO food_items
        (category_id, name, description, price, image_url, is_available)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *`,
        [
            category_id,
            name,
            description,
            price,
            image_url,
            is_available
        ]
    );

    return result.rows[0];
};

// GET ALL FOOD ITEMS
export const getAllFoodItems = async (): Promise<FoodItem[]> => {
    const result = await query(
        `SELECT * FROM food_items ORDER BY id ASC`
    );

    return result.rows;
};

// GET FOOD ITEM BY ID
export const getFoodItemById = async (
    id: number
): Promise<FoodItem | null> => {
    const result = await query(
        `SELECT * FROM food_items WHERE id = $1`,
        [id]
    );

    return result.rows[0] || null;
};

// GET FOOD ITEMS BY CATEGORY
export const getFoodItemsByCategory = async (
    categoryId: number
): Promise<FoodItem[]> => {
    const result = await query(
        `SELECT * FROM food_items
         WHERE category_id = $1
         ORDER BY id ASC`,
        [categoryId]
    );

    return result.rows;
};

// UPDATE FOOD ITEM
export const updateFoodItem = async (
    id: number,
    foodData: Partial<NewFoodItem>
): Promise<FoodItem | null> => {
    const {
        category_id,
        name,
        description,
        price,
        image_url,
        is_available
    } = foodData;

    const result = await query(
        `UPDATE food_items
         SET category_id = COALESCE($2, category_id),
             name = COALESCE($3, name),
             description = COALESCE($4, description),
             price = COALESCE($5, price),
             image_url = COALESCE($6, image_url),
             is_available = COALESCE($7, is_available)
         WHERE id = $1
         RETURNING *`,
        [
            id,
            category_id ?? null,
            name ?? null,
            description ?? null,
            price ?? null,
            image_url ?? null,
            is_available ?? null
        ]
    );

    return result.rows[0] || null;
};

// DELETE FOOD ITEM
export const deleteFoodItem = async (
    id: number
): Promise<FoodItem | null> => {
    const result = await query(
        `DELETE FROM food_items
         WHERE id = $1
         RETURNING *`,
        [id]
    );

    return result.rows[0] || null;
};

