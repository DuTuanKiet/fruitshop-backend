const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');

// Admin only
router.post('/', auth, role('admin'), categoryController.createCategory);
router.put('/:id', auth, role('admin'), categoryController.updateCategory);
router.delete('/:id', auth, role('admin'), categoryController.deleteCategory);

// Public (user/admin)
router.get('/', categoryController.getCategories);
router.get('/:id', categoryController.getCategoryById);

module.exports = router;