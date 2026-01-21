const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// All admin routes are protected and require Admin role
router.use(protect);
router.use(authorize('Admin'));

router.get('/users', adminController.getAllUsers);
router.get('/cards', adminController.getAllCards);
router.put('/users/:id/role', adminController.updateUserRole);
router.delete('/users/:id', adminController.deleteUser);

module.exports = router;
