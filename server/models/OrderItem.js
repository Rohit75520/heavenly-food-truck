const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const Order = require('./Order');
const FoodItem = require('./FoodItem');

const OrderItem = sequelize.define('OrderItem', {
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

Order.hasMany(OrderItem);
OrderItem.belongsTo(Order);

FoodItem.hasMany(OrderItem);
OrderItem.belongsTo(FoodItem);

module.exports = OrderItem;
