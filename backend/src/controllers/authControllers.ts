import { Request, Response } from 'express';
import * as authService from '../services/authService';


export const registerUser = async (req: Request, res: Response) => {
        const { name, surname, email, password, contact, address, role } = req.body;
        
       if (!name || !surname || !email || !password || !contact || !address || !role) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    try {
    const existingUser = await authService.getUserByEmail(email);

    if (existingUser) {
        return res.status(409).json({ message: 'User with this email already exists' });
    }
    const user = await authService.createUser(name, surname, email, password, contact, address, role);
    res.status(201).json(user);
} catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ message: 'Error registering user' });
}
};

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    try {
        const user = await authService.getUserByEmail(email);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error('Error logging in:', error);
        res.status(500).json({ message: 'Error logging in' });
    }
};

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        if(req.user!.role !== 'admin') {
            return res.status(403).json({ message: 'Only Admin can get all customers' });
        }
        const users = await authService.findAllUsers();
        res.status(200).json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Error fetching users' });
    }
};

export const getUserById = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);

        const user = await authService.findUserById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json(user);

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Error retrieving user"
        });
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        if(req.user!.role !== 'customer') {
            return res.status(403).json({ message: 'Only customers can update their profile' });
        }
        const id = parseInt(req.params.id as string);
        const updatedUser = await authService.updateUserById(id, req.body);
        
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(updatedUser);
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ message: 'Error updating user' });
    }
};
