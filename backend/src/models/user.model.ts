import mongoose, { Document, Schema } from 'mongoose';

// 1. TypeScript Interface - Pure User Data Type
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: 'patient' | 'doctor' | 'admin';
  phone?: string;
  profilePicture?: string;
  isVerified: boolean;
  otp?: string;
  otpExpiry?: Date;
  resetPasswordToken?: string;
  resetPasswordExpire?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// 2. Mongoose Schema with strict validation
const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Please provide your name'],
      trim: true,
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please provide your email'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: [6, 'Password must be at least 6 characters long'],
      select: false, // Security: Queries mein by-default password return nahi hoga
    },
    role: {
      type: String,
      enum: {
        values: ['patient', 'doctor', 'admin'],
        message: '{VALUE} is not a valid role',
      },
      default: 'patient',
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    profilePicture: {
      type: String,
      default: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png', // Default avatar
    },
    isVerified: {
      type: Boolean,
      default: false, // Email verification ke liye
    },
    // OTP fields for email verification
    otp: {
      type: String,
    },
    otpExpiry: {
      type: Date,
    },
    // Fields for Forgot/Reset Password
    resetPasswordToken: {
      type: String,
    },
    resetPasswordExpire: {
      type: Date,
    },
  },
  {
    timestamps: true, // Automatically creates createdAt and updatedAt
  }
);

// 3. Export User Model
export const User = mongoose.model<IUser>('User', userSchema);