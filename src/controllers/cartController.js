const cartService = require('../services/cartService');

exports.addToCart = async (req, res) => {
  try {
    const cart = await cartService.addToCart(
      req.userId,
      req.body.productId,
      req.body.quantity
    );

    res.status(200).json({
      message: 'Thêm vào giỏ hàng thành công',
      cart
    });
  } catch (err) {
    res.status(400).json({
      error: 'Lỗi khi thêm sản phẩm vào giỏ hàng',
      details: err.message
    });
  }
};

exports.getCart = async (req, res) => {
  try {
    const cart = await cartService.getCart(req.userId);
    res.status(200).json(cart);
  } catch (err) {
    if (err.message === 'CartNotFound') {
      res.status(404).json({ error: 'Không tìm thấy giỏ hàng' });
    } else {
      res.status(500).json({ error: 'Lỗi khi lấy giỏ hàng' });
    }
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const cart = await cartService.updateCartItem(
      req.userId,
      req.body.productId,
      req.body.quantity
    );

    res.status(200).json(cart);
  } catch (err) {
    if (err.message === 'ProductNotInCart') {
      res.status(404).json({ error: 'Sản phẩm không tồn tại trong giỏ hàng' });
    } else {
      res.status(400).json({
        error: 'Lỗi khi cập nhật giỏ hàng',
        details: err.message
      });
    }
  }
};

exports.removeCartItem = async (req, res) => {
  try {
    const cart = await cartService.removeCartItem(
      req.userId,
      req.body.productId
    );

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({
      error: 'Lỗi khi xóa sản phẩm khỏi giỏ hàng'
    });
  }
};