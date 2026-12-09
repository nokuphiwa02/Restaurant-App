import { Request, Response } from "express";

import {
    createRestaurant,
    getAllRestaurants,
    getRestaurantById,
    updateRestaurant,
    deleteRestaurant
} from "../services/restaurantServices";

// CREATE RESTAURANT
export const createRestaurantController = async (
    req: Request,
    res: Response
) => {
    try {
        const restaurant = await createRestaurant(req.body);

        res.status(201).json({
            message: "Restaurant created successfully",
            data: restaurant
        });
    } catch (error) {
        console.error("Error creating restaurant:", error);

        res.status(500).json({
            message: "Failed to create restaurant"
        });
    }
};

// GET ALL RESTAURANTS
export const getAllRestaurantsController = async (
    req: Request,
    res: Response
) => {
    try {
        const restaurants = await getAllRestaurants();

        res.status(200).json({
            data: restaurants
        });
    } catch (error) {
        console.error("Error fetching restaurants:", error);

        res.status(500).json({
            message: "Failed to fetch restaurants"
        });
    }
};

// GET RESTAURANT BY ID
export const getRestaurantByIdController = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        const restaurant = await getRestaurantById(id);

        if (!restaurant) {
            res.status(404).json({
                message: "Restaurant not found"
            });
            return;
        }

        res.status(200).json({
            data: restaurant
        });
    } catch (error) {
        console.error("Error fetching restaurant:", error);

        res.status(500).json({
            message: "Failed to fetch restaurant"
        });
    }
};

// UPDATE RESTAURANT
export const updateRestaurantController = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        const restaurant = await updateRestaurant(id, req.body);

        if (!restaurant) {
            res.status(404).json({
                message: "Restaurant not found"
            });
            return;
        }

        res.status(200).json({
            message: "Restaurant updated successfully",
            data: restaurant
        });
    } catch (error) {
        console.error("Error updating restaurant:", error);

        res.status(500).json({
            message: "Failed to update restaurant"
        });
    }
};

// DELETE RESTAURANT
export const deleteRestaurantController = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        const deleted = await deleteRestaurant(id);

        if (!deleted) {
            res.status(404).json({
                message: "Restaurant not found"
            });
            return;
        }

        res.status(200).json({
            message: "Restaurant deleted successfully"
        });
    } catch (error) {
        console.error("Error deleting restaurant:", error);

        res.status(500).json({
            message: "Failed to delete restaurant"
        });
    }
};