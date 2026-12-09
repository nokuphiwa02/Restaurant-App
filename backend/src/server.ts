import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path'; 
import { testDbConnection } from './config/database';
import  authRoutes  from './routes/authRoutes';
import categoryRoutes from './routes/categoryRoutes';
import foodItemRoutes from './routes/foodItemRoutes';
import orderRoutes from './routes/orderRoutes';
import paymentRoutes from './routes/paymentRoutes';
import orderItemRoutes from './routes/orderItemRoutes';
import restaurantRoutes from './routes/restaurantRoutes';
import reviewRoutes from './routes/reviewRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;



const startServer = async () => {
app.use(express.json());
app.use(cors());

 app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

  try {
    await testDbConnection();

  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
  app.use('/auth', authRoutes);
  app.use('/api', categoryRoutes);
  app.use('/api', foodItemRoutes);
  app.use('/api', orderRoutes);
  app.use('/api', paymentRoutes);
  app.use('/api', orderItemRoutes);
  app.use('/api', restaurantRoutes);
  app.use('/api', reviewRoutes);

  
app.listen(PORT, () => {
console.log(`http://localhost:${PORT}`);
});
}

startServer();