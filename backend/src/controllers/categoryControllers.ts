
import { Request, Response } from "express";

import {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} from "../services/categoryService";

// CREATE CATEGORY
export const createCategoryController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const category = await createCategory(req.body);

        res.status(201).json({
            message: "Category created successfully",
            category
        });
    } catch (error) {
        console.error("Error creating category:", error);
        res.status(500).json({
            message: "Failed to create category"
        });
    }
};

// GET ALL CATEGORIES
export const getAllCategoriesController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const categories = await getAllCategories();

        res.status(200).json({
            categories
        });
    } catch (error) {
        console.error("Error fetching categories:", error);
        res.status(500).json({
            message: "Failed to fetch categories"
        });
    }
};

// GET CATEGORY BY ID
export const getCategoryByIdController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ message: "Invalid category ID" });
            return;
        }

        const category = await getCategoryById(id);

        if (!category) {
            res.status(404).json({ message: "Category not found" });
            return;
        }

        res.status(200).json({ category });
    } catch (error) {
        console.error("Error fetching category:", error);
        res.status(500).json({
            message: "Failed to fetch category"
        });
    }
};

// UPDATE CATEGORY
export const updateCategoryController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ message: "Invalid category ID" });
            return;
        }

        const category = await updateCategory(id, req.body);

        if (!category) {
            res.status(404).json({ message: "Category not found" });
            return;
        }

        res.status(200).json({
            message: "Category updated successfully",
            category
        });
    } catch (error) {
        console.error("Error updating category:", error);
        res.status(500).json({
            message: "Failed to update category"
        });
    }
};

// DELETE CATEGORY
export const deleteCategoryController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const id = Number(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ message: "Invalid category ID" });
            return;
        }

        const category = await deleteCategory(id);

        if (!category) {
            res.status(404).json({ message: "Category not found" });
            return;
        }

        res.status(200).json({
            message: "Category deleted successfully",
            category
        });
    } catch (error) {
        console.error("Error deleting category:", error);
        res.status(500).json({
            message: "Failed to delete category"
        });
    }
};
