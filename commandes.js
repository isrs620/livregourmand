const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const { createCommande } = require('../controllers/commandeController');

router.post('/', authenticate, createCommande);

module.exports = router;