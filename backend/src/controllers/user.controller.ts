import { Request, Response } from 'express';
import { User } from '../models/user.model';

// @desc    Create a new user
// @route   POST /api/users
export const createUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, role, phone } = req.body;

    // 1. Check if user with this email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({
        success: false,
        message: 'User already exists with this email',
      });
      return;
    }

    // 2. Create new user in MongoDB
    const newUser = await User.create({
      name,
      email,
      password,
      role,
      phone,
    });

    // 3. Return success response
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: newUser,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error while creating user',
    });
  }
};

// @desc    Get all users
// @route   GET /api/users
export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    // Fetch all users from database (password is automatically excluded due to select: false)
    const users = await User.find();

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error while fetching users',
    });
  }
};