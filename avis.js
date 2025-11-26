const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/authMiddleware');
const { addAvis } = require('../controllers/avisController');

router.post('/:id/avis', authenticate, addAvis);

module.exports = router;