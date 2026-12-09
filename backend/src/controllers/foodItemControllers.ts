
import { Request, Response } from "express";

import {
    createFoodItem,
    getAllFoodItems,
    getFoodItemById,
    getFoodItemsByCategory,
    updateFoodItem,
    deleteFoodItem
} from "../services/foodItemService";

// CREATE FOOD ITEM
export const createFoodItemController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const foodItem = await createFoodItem(req.body);

        res.status(201).json({
            message: "Food item created successfully",
            foodItem
        });
    } catch (error) {
        console.error("Error creating food item:", error);
        res.status(500).json({
            message: "Failed to create food item"
        });
    }
};

// GET ALL FOOD ITEMS
export const getAllFoodItemsController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const foodItems = await getAllFoodItems();

        res.status(200).json({ foodItems });
    } catch (error) {
        console.error("Error fetching food items:", error);
        res.status(500).json({
            message: "Failed to fetch food items"
        });
    }
};

// GET FOOD ITEM BY ID
export const getFoodItemByIdController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({ message: "Invalid food item ID" });
            return;
        }

        const foodItem = await getFoodItemById(id);

        if (!foodItem) {
            res.status(404).json({ message: "Food item not found" });
            return;
        }

        res.status(200).json({ foodItem });
    } catch (error) {
        console.error("Error fetching food item:", error);
        res.status(500).json({
            message: "Failed to fetch food item"
        });
    }
};

// GET FOOD ITEMS BY CATEGORY
export const getFoodItemsByCategoryController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const categoryId = Number(req.params.categoryId);

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            res.status(400).json({ message: "Invalid category ID" });
            return;
        }

        const foodItems = await getFoodItemsByCategory(categoryId);

        res.status(200).json({ foodItems });
    } catch (error) {
        console.error("Error fetching food items by category:", error);
        res.status(500).json({
            message: "Failed to fetch food items by category"
        });
    }
};

// UPDATE FOOD ITEM
export const updateFoodItemController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({ message: "Invalid food item ID" });
            return;
        }

        const foodItem = await updateFoodItem(id, req.body);

        if (!foodItem) {
            res.status(404).json({ message: "Food item not found" });
            return;
        }

        res.status(200).json({
            message: "Food item updated successfully",
            foodItem
        });
    } catch (error) {
        console.error("Error updating food item:", error);
        res.status(500).json({
            message: "Failed to update food item"
        });
    }
};

// DELETE FOOD ITEM
export const deleteFoodItemController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({ message: "Invalid food item ID" });
            return;
        }

        const foodItem = await deleteFoodItem(id);

        if (!foodItem) {
            res.status(404).json({ message: "Food item not found" });
            return;
        }

        res.status(200).json({
            message: "Food item deleted successfully",
            foodItem
        });
    } catch (error) {
        console.error("Error deleting food item:", error);
        res.status(500).json({
            message: "Failed to delete food item"
        });
    }
};
