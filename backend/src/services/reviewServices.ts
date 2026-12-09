import {pool} from "../config/database";
import { Review, NewReview } from "../types/review.types";

// CREATE REVIEW
export const createReview = async (
    review: NewReview
): Promise<Review> => {
    const { user_id, food_item_id, rating, comment } = review;

    const result = await pool.query(
        `INSERT INTO reviews
        (user_id, food_item_id, rating, comment)
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [user_id, food_item_id, rating, comment]
    );

    return result.rows[0];
};

// GET ALL REVIEWS
export const getAllReviews = async (): Promise<Review[]> => {
    const result = await pool.query(
        "SELECT * FROM reviews ORDER BY id DESC"
    );

    return result.rows;
};

// GET REVIEW BY ID
export const getReviewById = async (
    id: number
): Promise<Review | null> => {
    const result = await pool.query(
        "SELECT * FROM reviews WHERE id = $1",
        [id]
    );

    return result.rows[0] || null;
};

// GET REVIEWS BY FOOD ITEM
export const getReviewsByFoodItem = async (
    foodItemId: number
): Promise<Review[]> => {
    const result = await pool.query(
        "SELECT * FROM reviews WHERE food_item_id = $1 ORDER BY id DESC",
        [foodItemId]
    );

    return result.rows;
};

// GET REVIEWS BY USER
export const getReviewsByUser = async (
    userId: number
): Promise<Review[]> => {
    const result = await pool.query(
        "SELECT * FROM reviews WHERE user_id = $1 ORDER BY id DESC",
        [userId]
    );

    return result.rows;
};

// UPDATE REVIEW
export const updateReview = async (
    id: number,
    review: Partial<NewReview>
): Promise<Review | null> => {
    const { rating, comment } = review;

    const result = await pool.query(
        `UPDATE reviews
        SET rating = COALESCE($1, rating),
            comment = COALESCE($2, comment)
        WHERE id = $3
        RETURNING *`,
        [rating, comment, id]
    );

    return result.rows[0] || null;
};

// DELETE REVIEW
export const deleteReview = async (
    id: number
): Promise<boolean> => {
    const result = await pool.query(
        "DELETE FROM reviews WHERE id = $1",
        [id]
    );

    return (result.rowCount ?? 0) > 0;
};