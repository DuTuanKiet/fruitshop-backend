const productService = require('../services/productService');

/* ============ ADMIN ============ */

exports.createProduct = async (req, res) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json({
      message: 'Thêm sản phẩm thành công',
      product
    });
  } catch (err) {
    if (err.message === 'MissingProductData') {
      res.status(400).json({ error: 'Thiếu dữ liệu sản phẩm' });
    } else if (err.message === 'InvalidCategory') {
      res.status(400).json({ error: 'Category không hợp lệ' });
    } else {
      res.status(400).json({
        error: 'Thêm sản phẩm thất bại',
        details: err.message
      });
    }
  }
};

/* ============ USER / ADMIN ============ */

exports.getAllProducts = async (req, res) => {
  try {
    const products = await productService.getProducts(req.query);
    res.status(200).json({
      message: 'Danh sách sản phẩm',
      products
    });
  } catch (err) {
    res.status(500).json({
      error: 'Không thể lấy danh sách sản phẩm',
      details: err.message
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id);
    res.status(200).json({
      message: 'Chi tiết sản phẩm',
      product
    });
  } catch (err) {
    if (err.message === 'ProductNotFound') {
      res.status(404).json({ error: 'Không tìm thấy sản phẩm' });
    } else {
      res.status(500).json({ error: 'Lỗi khi lấy sản phẩm' });
    }
  }
};

/* ============ ADMIN ============ */

exports.updateProduct = async (req, res) => {
  try {
    const product = await productService.updateProduct(
      req.params.id,
      req.body
    );

    res.status(200).json({
      message: 'Cập nhật thành công',
      product
    });
  } catch (err) {
    if (err.message === 'ProductNotFound') {
      res.status(404).json({ error: 'Không tìm thấy sản phẩm để cập nhật' });
    } else {
      res.status(400).json({
        error: 'Cập nhật thất bại',
        details: err.message
      });
    }
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await productService.deleteProduct(req.params.id);
    res.status(200).json({
      message: 'Xóa sản phẩm thành công'
    });
  } catch (err) {
    if (err.message === 'ProductNotFound') {
      res.status(404).json({ error: 'Không có sản phẩm để xóa' });
    } else {
      res.status(500).json({ error: 'Xóa sản phẩm thất bại' });
    }
  }
};