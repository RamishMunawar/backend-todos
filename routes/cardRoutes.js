const express = require('express');
const router = express.Router();
const cardController = require('../controllers/cardController');
const { protect } = require('../middleware/auth');
const { validateCard, validateCardUpdate } = require('../middleware/validation');

// All routes are protected
router.use(protect);

router.post('/', validateCard, cardController.createCard);
router.get('/', cardController.getCards);
router.get('/:id', cardController.getCard);
router.put('/:id', validateCardUpdate, cardController.updateCard);
router.delete('/:id', cardController.deleteCard);

module.exports = router;
