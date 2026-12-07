
const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = require('./config/db');
const userRouter = require('./routes/userRoutes');
const productRouter = require('./routes/productRoutes');
const orderRouter = require('./routes/orderRoutes');
const recommendationRouter = require('./routes/recommendationRoutes');

const app = express();

app.use(express.json());
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: "E-commerce Backend API is running"
    });
});

app.use('/api/v1/user', userRouter);
app.use('/api/v1/product', productRouter);
app.use('/api/v1/order', orderRouter);
app.use('/api/v1/recommendations', recommendationRouter);

connectDB();

if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
