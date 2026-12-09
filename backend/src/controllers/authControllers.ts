
import { Request, Response } from "express";
import * as authService from "../services/authService";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// REGISTER USER
export const registerUser = async (req: Request, res: Response) => {
  const {
    name,
    surname,
    email,
    password,
    contact_number,
    address,
  } = req.body;

  if (
    !name ||
    !surname ||
    !email ||
    !password ||
    !contact_number ||
    !address
  ) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  try {
    const existingUser = await authService.getUserByEmail(email);

    if (existingUser) {
      return res.status(409).json({
        message: "User with this email already exists",
      });
    }

    const user = await authService.createUser(
      name,
      surname,
      email,
      password,
      String(contact_number),
      address,
      "customer"
    );

    return res.status(201).json({
      message: "Registration successful",
      user,
    });
  } catch (error) {
    console.error("Error registering user:", error);

    return res.status(500).json({
      message: "Error registering user",
    });
  }
};

// LOGIN USER
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  try {
    const user = await authService.getUserByEmail(email);

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    const { password: _, ...safeUser } = user;

    return res.status(200).json({
      message: "Login successful",
      token,
      user: safeUser,
    });
  } catch (error) {
    console.error("Error logging in:", error);

    return res.status(500).json({
      message: "Error logging in",
    });
  }
};

// GET ALL USERS (ADMIN ONLY)
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Not authorized. Please log in.",
      });
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Only admins can get all customers",
      });
    }

    const users = await authService.findAllUsers();

    return res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);

    return res.status(500).json({
      message: "Error fetching users",
    });
  }
};

// GET USER BY ID
export const getUserById = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Please log in",
      });
    }

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    if (req.user.role !== "admin" && req.user.id !== id) {
      return res.status(403).json({
        message: "You can only view your own profile",
      });
    }

    const user = await authService.findUserById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error("Error retrieving user:", error);

    return res.status(500).json({
      message: "Error retrieving user",
    });
  }
};

// UPDATE USER
export const updateUser = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Please log in",
      });
    }

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    if (req.user.role !== "admin" && req.user.id !== id) {
      return res.status(403).json({
        message: "You can only update your own profile",
      });
    }

    const {
      name,
      surname,
      email,
      contact_number,
      address,
    } = req.body;

    const updatedUser = await authService.updateUserById(id, {
      name,
      surname,
      email,
      contact_number: contact_number
        ? String(contact_number)
        : undefined,
      address,
    });

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Error updating user:", error);

    return res.status(500).json({
      message: "Error updating user",
    });
  }
};

// DELETE USER (ADMIN ONLY)
export const deleteUser = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Please log in",
      });
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Only admins can delete users",
      });
    }

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const deletedUser = await authService.deleteUser(id);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User deleted successfully",
      user: deletedUser,
    });
  } catch (error) {
    console.error("Error deleting user:", error);

    return res.status(500).json({
      message: "Error deleting user",
    });
  }
};
