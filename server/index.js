require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { sequelize, connectDB } = require('./config/db');

// Connect Database
connectDB();

const app = express();
const port = process.env.PORT || 5000;

app.use(helmet());
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello from the Heavenly Food Truck server!');
});

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/fooditems', require('./routes/foodItems'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', require('./routes/users'));

sequelize.sync().then(() => {
  app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
  });
});
