const orderService = require('../services/orderService');

/* ============ USER ============ */

exports.createOrder = async (req, res) => {
  try {
    const order = await orderService.createOrder(req.user.id);

    res.status(201).json({
      message: 'Đặt hàng thành công',
      order
    });
  } catch (err) {
    if (err.message === 'CartEmpty') {
      res.status(400).json({ error: 'Giỏ hàng trống' });
    } else {
      res.status(500).json({ error: 'Lỗi khi tạo đơn hàng' });
    }
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await orderService.getOrdersByUser(req.user.id);
    res.status(200).json(orders);
  } catch {
    res.status(500).json({ error: 'Lỗi khi lấy danh sách đơn hàng' });
  }
};

/* ============ ADMIN / USER ============ */

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await orderService.getAllOrders();
    res.status(200).json(orders);
  } catch {
    res.status(500).json({ error: 'Lỗi khi lấy tất cả đơn hàng' });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await orderService.getOrderById(req.params.id);

    // check quyền: user chỉ xem đơn của mình
    if (
      order.userId.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        error: 'Không có quyền xem đơn hàng này'
      });
    }

    res.status(200).json(order);
  } catch (err) {
    if (err.message === 'OrderNotFound') {
      res.status(404).json({ error: 'Không tìm thấy đơn hàng' });
    } else {
      res.status(500).json({ error: 'Lỗi khi lấy đơn hàng' });
    }
  }
};