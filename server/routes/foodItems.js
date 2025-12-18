const express = require('express');

const router = express.Router();
const auth = require('../middleware/auth');
const FoodItem = require('../models/FoodItem');

// @route   POST api/fooditems
// @desc    Create a food item
// @access  Private (Admin)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(401).json({ msg: 'Not authorized' });
  }

  const { name, description, price, category, imageUrl } = req.body;

  try {
    const foodItem = await FoodItem.create({
      name,
      description,
      price,
      category,
      imageUrl,
    });
    return res.json(foodItem);
  } catch (err) {
    console.error(err.message);
    return res.status(500).send('Server Error');
  }
});

// @route   GET api/fooditems
// @desc    Get all food items
// @access  Public
router.get('/', async (req, res) => {
  try {
    const foodItems = await FoodItem.findAll();
    return res.json(foodItems);
  } catch (err) {
    console.error(err.message);
    return res.status(500).send('Server Error');
  }
});

// @route   PUT api/fooditems/:id
// @desc    Update a food item
// @access  Private (Admin)
router.put('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(401).json({ msg: 'Not authorized' });
  }

  const { name, description, price, category, imageUrl } = req.body;

  try {
    const foodItem = await FoodItem.findByPk(req.params.id);

    if (!foodItem) return res.status(404).json({ msg: 'Food item not found' });

    foodItem.name = name;
    foodItem.description = description;
    foodItem.price = price;
    foodItem.category = category;
    foodItem.imageUrl = imageUrl;

    await foodItem.save();

    return res.json(foodItem);
  } catch (err) {
    console.error(err.message);
    return res.status(500).send('Server Error');
  }
});

// @route   DELETE api/fooditems/:id
// @desc    Delete a food item
// @access  Private (Admin)
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(401).json({ msg: 'Not authorized' });
  }

  try {
    const foodItem = await FoodItem.findByPk(req.params.id);

    if (!foodItem) return res.status(404).json({ msg: 'Food item not found' });

    await foodItem.destroy();

    return res.json({ msg: 'Food item removed' });
  } catch (err) {
    console.error(err.message);
    return res.status(500).send('Server Error');
  }
});

module.exports = router;
