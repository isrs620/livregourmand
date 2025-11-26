const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/authMiddleware');
const { addCommentaire, validateComment } = require('../controllers/commentaireController');

router.post('/:id/commentaires', authenticate, addCommentaire);
router.put('/:id/valider', authenticate, authorize('editeur','gestionnaire','administrateur'), validateComment);

module.exports = router;