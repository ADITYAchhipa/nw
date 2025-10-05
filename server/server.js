import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors'
import connectDB from './config/db.js';
import 'dotenv/config';
import userRouter from './routes/userRoutes.js';
import sellerRouter from './routes/sellerRoutes.js';
import connectCloudinary from './config/cloudinary.js';
import productRouter from './routes/productRoutes.js';
import cartRouter from './routes/cartRoute.js';
import addressRouter from './routes/addressRoute.js';
import orderRouter from './routes/orderRoute.js';
import { stripeWebhooks } from './controller/orderController.js';




const app = express();

const port = process.env.PORT || 4000;

await connectDB();
await connectCloudinary();

// middleware configuration

const allowedOrigins=['http://localhost:5173','https://greencart-steel.vercel.app']
app.post('/stripe',express.raw({type:'application/json'}),stripeWebhooks)




app.use(express.json());
app.use(cookieParser());
app.use(cors({origin:allowedOrigins,credentials:true}));




app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api/user',userRouter)
app.use('/api/seller',sellerRouter)
app.use('/api/product',productRouter)
app.use('/api/cart',cartRouter)
app.use('/api/address',addressRouter)
app.use('/api/order',orderRouter)

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});