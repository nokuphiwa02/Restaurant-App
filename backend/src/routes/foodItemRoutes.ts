
import { Router } from "express";

import {
    createFoodItemController,
    getAllFoodItemsController,
    getFoodItemByIdController,
    getFoodItemsByCategoryController,
    updateFoodItemController,
    deleteFoodItemController
} from "../controllers/foodItemControllers";

const router = Router();

router.post("/food-items", createFoodItemController);
router.get("/food-items", getAllFoodItemsController);
router.get("/food-items/category/:categoryId", getFoodItemsByCategoryController);
router.get("/food-items/:id", getFoodItemByIdController);
router.put("/food-items/:id", updateFoodItemController);
router.delete("/food-items/:id", deleteFoodItemController);

export default router;
