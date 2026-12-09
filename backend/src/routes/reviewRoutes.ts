import { Router } from "express";

import {
    createReviewController,
    getAllReviewsController,
    getReviewByIdController,
    getReviewsByFoodItemController,
    getReviewsByUserController,
    updateReviewController,
    deleteReviewController
} from "../controllers/reviewControllers";

const router = Router();

// CREATE REVIEW
router.post("/", createReviewController);

// GET ALL REVIEWS
router.get("/", getAllReviewsController);

// GET REVIEWS BY FOOD ITEM
router.get("/food-item/:foodItemId", getReviewsByFoodItemController);

// GET REVIEWS BY USER
router.get("/reviews/user/:userId", getReviewsByUserController);

// GET REVIEW BY ID
router.get("/reviews/:id", getReviewByIdController);

// UPDATE REVIEW
router.put("/reviews/:id", updateReviewController);

// DELETE REVIEW
router.delete("/reviews/:id", deleteReviewController);

export default router;