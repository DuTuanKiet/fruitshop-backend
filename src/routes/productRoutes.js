const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

const auth = require('../middlewares/auth');
const role = require('../middlewares/role');

// public
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// admin 
router.post('/', auth, role('admin'), productController.createProduct);
router.put('/:id', auth, role('admin'), productController.updateProduct);
router.delete('/:id', auth, role('admin'), productController.deleteProduct);

module.exports = router;
