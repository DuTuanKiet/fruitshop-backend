const Order = require('../models/order');
const Cart = require('../models/carts');

exports.createOrder = async (userId) => {
  const cart = await Cart
    .findOne({ userId })
    .populate('products.productId');

  if (!cart || cart.products.length === 0) {
    throw new Error('CartEmpty');
  }

  const items = cart.products.map(p => ({
    productId: p.productId._id,
    name: p.productId.name,
    price: p.productId.price,
    quantity: p.quantity
  }));

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const order = new Order({
    userId,
    items,
    totalPrice
  });

  await order.save();

  // clear cart
  cart.products = [];
  await cart.save();

  return order;
};

exports.getOrdersByUser = async (userId) => {
  return Order.find({ userId }).sort({ createdAt: -1 });
};

exports.getAllOrders = async () => {
  return Order.find().sort({ createdAt: -1 });
};

exports.getOrderById = async (orderId) => {
  const order = await Order.findById(orderId);
  if (!order) {
    throw new Error('OrderNotFound');
  }
  return order;
};
