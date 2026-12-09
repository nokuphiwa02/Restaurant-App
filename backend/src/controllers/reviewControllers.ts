import { Request, Response } from "express";

import {
    createReview,
    getAllReviews,
    getReviewById,
    getReviewsByFoodItem,
    getReviewsByUser,
    updateReview,
    deleteReview
} from "../services/reviewServices";

// CREATE REVIEW
export const createReviewController = async (
    req: Request,
    res: Response
) => {
    try {
        const review = await createReview(req.body);

        res.status(201).json({
            message: "Review created successfully",
            data: review
        });
    } catch (error) {
        console.error("Error creating review:", error);

        res.status(500).json({
            message: "Failed to create review"
        });
    }
};

// GET ALL REVIEWS
export const getAllReviewsController = async (
    req: Request,
    res: Response
) => {
    try {
        const reviews = await getAllReviews();

        res.status(200).json({
            data: reviews
        });
    } catch (error) {
        console.error("Error fetching reviews:", error);

        res.status(500).json({
            message: "Failed to fetch reviews"
        });
    }
};

// GET REVIEW BY ID
export const getReviewByIdController = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        const review = await getReviewById(id);

        if (!review) {
            res.status(404).json({
                message: "Review not found"
            });
            return;
        }

        res.status(200).json({
            data: review
        });
    } catch (error) {
        console.error("Error fetching review:", error);

        res.status(500).json({
            message: "Failed to fetch review"
        });
    }
};

// GET REVIEWS BY FOOD ITEM
export const getReviewsByFoodItemController = async (
    req: Request,
    res: Response
) => {
    try {
        const foodItemId = Number(req.params.foodItemId);

        const reviews = await getReviewsByFoodItem(foodItemId);

        res.status(200).json({
            data: reviews
        });
    } catch (error) {
        console.error("Error fetching food item reviews:", error);

        res.status(500).json({
            message: "Failed to fetch food item reviews"
        });
    }
};

// GET REVIEWS BY USER
export const getReviewsByUserController = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = Number(req.params.userId);

        const reviews = await getReviewsByUser(userId);

        res.status(200).json({
            data: reviews
        });
    } catch (error) {
        console.error("Error fetching user reviews:", error);

        res.status(500).json({
            message: "Failed to fetch user reviews"
        });
    }
};

// UPDATE REVIEW
export const updateReviewController = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        const review = await updateReview(id, req.body);

        if (!review) {
            res.status(404).json({
                message: "Review not found"
            });
            return;
        }

        res.status(200).json({
            message: "Review updated successfully",
            data: review
        });
    } catch (error) {
        console.error("Error updating review:", error);

        res.status(500).json({
            message: "Failed to update review"
        });
    }
};

// DELETE REVIEW
export const deleteReviewController = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        const deleted = await deleteReview(id);

        if (!deleted) {
            res.status(404).json({
                message: "Review not found"
            });
            return;
        }

        res.status(200).json({
            message: "Review deleted successfully"
        });
    } catch (error) {
        console.error("Error deleting review:", error);

        res.status(500).json({
            message: "Failed to delete review"
        });
    }
};