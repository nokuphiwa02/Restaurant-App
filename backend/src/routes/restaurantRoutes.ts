import { Router } from "express";

import {
    createRestaurantController,
    getAllRestaurantsController,
    getRestaurantByIdController,
    updateRestaurantController,
    deleteRestaurantController
} from "../controllers/restaurantControllers";

const router = Router();

// CREATE RESTAURANT
router.post("/restaurants", createRestaurantController);

// GET ALL RESTAURANTS
router.get("/restaurants", getAllRestaurantsController);

// GET RESTAURANT BY ID
router.get("/restaurants/:id", getRestaurantByIdController);

// UPDATE RESTAURANT
router.put("/restaurants/:id", updateRestaurantController);

// DELETE RESTAURANT
router.delete("/restaurants/:id", deleteRestaurantController);

export default router;