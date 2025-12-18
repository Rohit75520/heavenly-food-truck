const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');

const Order = sequelize.define('Order', {
  totalPrice: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  deliveryAddress: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM(
      'pending',
      'confirmed',
      'preparing',
      'out for delivery',
      'delivered',
      'cancelled',
    ),
    defaultValue: 'pending',
  },
});

User.hasMany(Order, { as: 'customerOrders', foreignKey: 'customerId' });
Order.belongsTo(User, { as: 'customer', foreignKey: 'customerId' });

User.hasMany(Order, {
  as: 'deliveryPartnerOrders',
  foreignKey: 'deliveryPartnerId',
});
Order.belongsTo(User, {
  as: 'deliveryPartner',
  foreignKey: 'deliveryPartnerId',
});

module.exports = Order;
