const Cart = require('../models/carts');

/* ================== HELPER ================== */

const getProductId = (p) =>
  p.productId._id
    ? p.productId._id.toString()
    : p.productId.toString();

const cleanCart = (cart) => ({
  userId: cart.userId,
  products: cart.products.map(p => ({
    productId: p.productId._id || p.productId,
    name: p.productId.name,
    price: p.productId.price,
    quantity: p.quantity
  }))
});

const findCart = async (userId) => {
  const cart = await Cart
    .findOne({ userId })
    .populate('products.productId');

  if (!cart) {
    throw new Error('CartNotFound');
  }

  return cart;
};

/* ================== SERVICE ================== */

exports.addToCart = async (userId, productId, quantity) => {
  if (!productId || quantity <= 0) {
    throw new Error('InvalidData');
  }

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = new Cart({
      userId,
      products: [{ productId, quantity }]
    });
  } else {
    const product = cart.products.find(
      p => getProductId(p) === productId
    );

    if (product) {
      product.quantity += quantity;
    } else {
      cart.products.push({ productId, quantity });
    }
  }

  await cart.save();

  cart = await findCart(userId);
  return cleanCart(cart);
};

exports.getCart = async (userId) => {
  const cart = await findCart(userId);
  return cleanCart(cart);
};

exports.updateCartItem = async (userId, productId, quantity) => {
  if (quantity <= 0) {
    throw new Error('InvalidQuantity');
  }

  const cart = await findCart(userId);

  const product = cart.products.find(
    p => getProductId(p) === productId
  );

  if (!product) {
    throw new Error('ProductNotInCart');
  }

  product.quantity = quantity;
  await cart.save();

  return cleanCart(cart);
};

exports.removeCartItem = async (userId, productId) => {
  const cart = await findCart(userId);

  cart.products = cart.products.filter(
    p => getProductId(p) !== productId
  );

  await cart.save();
  return cleanCart(cart);
};
