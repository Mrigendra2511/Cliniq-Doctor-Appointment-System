import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import userRoutes from './routes/user.routes';

// 1. Load environment variables
dotenv.config();

// 2. Connect to Database
connectDB();

// 3. Create Express app
const app = express();

// 4. Middleware to parse JSON
app.use(express.json());

// 5. Port configuration
const PORT = process.env.PORT || 5000;

// 6. Root Route
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    message: 'Welcome to Cliniq API! Server is up and running.',
  });
});

// 7. Health Check API
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    message: 'Cliniq Backend API is running successfully!',
  });
});

// 8. Mount User Routes
app.use('/api/users', userRoutes);

// 9. Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});