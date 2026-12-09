
import { Router } from "express";

import {
    createCategoryController,
    getAllCategoriesController,
    getCategoryByIdController,
    updateCategoryController,
    deleteCategoryController
} from "../controllers/categoryControllers";

const router = Router();

router.post("/categories", createCategoryController);
router.get("/categories", getAllCategoriesController);
router.get("/categories/:id", getCategoryByIdController);
router.put("/categories/:id", updateCategoryController);
router.delete("/categories/:id", deleteCategoryController);

export default router;
