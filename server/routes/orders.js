const express = require('express');

const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const User = require('../models/User');
const FoodItem = require('../models/FoodItem');

// @route   POST api/orders
// @desc    Create an order
// @access  Private
router.post('/', auth, async (req, res) => {
  const { items, totalPrice, deliveryAddress } = req.body;

  try {
    const order = await Order.create({
      customerId: req.user.id,
      totalPrice,
      deliveryAddress,
    });

    const orderItems = items.map((item) => ({
      ...item,
      OrderId: order.id,
    }));

    await OrderItem.bulkCreate(orderItems);

    return res.json(order);
  } catch (err) {
    console.error(err.message);
    return res.status(500).send('Server Error');
  }
});

// @route   GET api/orders
// @desc    Get all orders for a user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { customerId: req.user.id },
      include: [{ model: OrderItem, include: [FoodItem] }],
      order: [['createdAt', 'DESC']],
    });
    return res.json(orders);
  } catch (err) {
    console.error(err.message);
    return res.status(500).send('Server Error');
  }
});

// @route   GET api/orders/all
// @desc    Get all orders (admin)
// @access  Private (Admin)
router.get('/all', auth, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(401).json({ msg: 'Not authorized' });
  }

  try {
    const orders = await Order.findAll({
      include: [
        { model: User, as: 'customer', attributes: ['name', 'email'] },
        { model: OrderItem, include: [FoodItem] },
      ],
      order: [['createdAt', 'DESC']],
    });
    return res.json(orders);
  } catch (err) {
    console.error(err.message);
    return res.status(500).send('Server Error');
  }
});

// @route   PUT api/orders/status/:id
// @desc    Update order status (admin/delivery partner)
// @access  Private (Admin/Delivery Partner)
router.put('/status/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'deliveryPartner') {
    return res.status(401).json({ msg: 'Not authorized' });
  }

  const { status } = req.body;

  try {
    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({ msg: 'Order not found' });
    }

    if (
      req.user.role === 'deliveryPartner' &&
      order.deliveryPartnerId !== req.user.id
    ) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    order.status = status;
    await order.save();
    return res.json(order);
  } catch (err) {
    console.error(err.message);
    return res.status(500).send('Server Error');
  }
});

// @route   PUT api/orders/assign/:id
// @desc    Assign a delivery partner to an order (admin)
// @access  Private (Admin)
router.put('/assign/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(401).json({ msg: 'Not authorized' });
  }

  const { deliveryPartnerId } = req.body;

  try {
    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({ msg: 'Order not found' });
    }

    order.deliveryPartnerId = deliveryPartnerId;
    await order.save();
    return res.json(order);
  } catch (err) {
    console.error(err.message);
    return res.status(500).send('Server Error');
  }
});

// @route   GET api/orders/delivery
// @desc    Get all orders for a delivery partner
// @access  Private (Delivery Partner)
router.get('/delivery', auth, async (req, res) => {
  if (req.user.role !== 'deliveryPartner') {
    return res.status(401).json({ msg: 'Not authorized' });
  }

  try {
    const orders = await Order.findAll({
      where: { deliveryPartnerId: req.user.id },
      include: [{ model: OrderItem, include: [FoodItem] }],
      order: [['createdAt', 'DESC']],
    });
    return res.json(orders);
  } catch (err) {
    console.error(err.message);
    return res.status(500).send('Server Error');
  }
});

module.exports = router;
