
import { query } from "../config/database";
import { Category, NewCategory } from "../types/category.types";

// CREATE CATEGORY
export const createCategory = async (
    categoryData: NewCategory
): Promise<Category> => {
    const { name, description, image_url } = categoryData;

    const result = await query(
        `INSERT INTO categories
        (name, description, image_url)
        VALUES ($1, $2, $3)
        RETURNING *`,
        [name, description, image_url]
    );

    return result.rows[0];
};

// GET ALL CATEGORIES
export const getAllCategories = async (): Promise<Category[]> => {
    const result = await query(
        `SELECT * FROM categories ORDER BY id ASC`
    );

    return result.rows;
};

// GET CATEGORY BY ID
export const getCategoryById = async (
    id: number
): Promise<Category | null> => {
    const result = await query(
        `SELECT * FROM categories WHERE id = $1`,
        [id]
    );

    return result.rows[0] || null;
};

// UPDATE CATEGORY
export const updateCategory = async (
    id: number,
    categoryData: Partial<NewCategory>
): Promise<Category | null> => {
    const { name, description, image_url } = categoryData;

    const result = await query(
        `UPDATE categories
         SET name = COALESCE($2, name),
             description = COALESCE($3, description),
             image_url = COALESCE($4, image_url)
         WHERE id = $1
         RETURNING *`,
        [
            id,
            name ?? null,
            description ?? null,
            image_url ?? null
        ]
    );

    return result.rows[0] || null;
};

// DELETE CATEGORY
export const deleteCategory = async (
    id: number
): Promise<Category | null> => {
    const result = await query(
        `DELETE FROM categories
         WHERE id = $1
         RETURNING *`,
        [id]
    );

    return result.rows[0] || null;
};
