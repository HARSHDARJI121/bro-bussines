const express = require('express');
const router = express.Router();


const authRoutes = require('./auth');
const { getItems, createItem } = require('../controllers/index');

// Define routes
router.get('/items', getItems);
router.post('/items', createItem);
router.use('/auth', authRoutes);

module.exports = router;