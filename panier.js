const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const { getPanier, addItem } = require('../controllers/panierController');

router.get('/', authenticate, getPanier);
router.post('/items', authenticate, addItem);

module.exports = router;