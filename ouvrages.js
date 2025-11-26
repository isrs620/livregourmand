const express = require('express');
const router = express.Router();
const { listPublic, getDetail } = require('../controllers/ouvrageController');

router.get('/', listPublic);
router.get('/:id', getDetail);

module.exports = router;