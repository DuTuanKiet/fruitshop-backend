require('dotenv').config();

const express = require('express');
const cors = require('cors');

/* Routes */
const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

/* Config */
const connectDB = require('./config/db');
const PORT = require('./config/server');

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* Routes */
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

/* MongoDB */
connectDB();

/* Start server */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
