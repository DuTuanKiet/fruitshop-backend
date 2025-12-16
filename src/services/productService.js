const Product = require('../models/product');
const Category = require('../models/category');

/* ================= HELPER ================= */

const cleanProduct = (product) => ({
  id: product._id,
  name: product.name,
  price: product.price,
  description: product.description,
  image: product.image,
  category: product.category,
  stock: product.stock,
  createdAt: product.createdAt
});

/* ================= SERVICE ================= */

exports.createProduct = async (data) => {
  const { name, price, stock, category } = data;

  if (!name || !price || stock === undefined || !category) {
    throw new Error('MissingProductData');
  }

  const cat = await Category.findById(category);
  if (!cat || cat.type !== 'product') {
    throw new Error('InvalidCategory');
  }

  const product = await Product.create(data);
  return cleanProduct(product);
};

exports.getProducts = async (filters) => {
  const { categoryId, priceCategoryId, minPrice, maxPrice } = filters;
  const query = {};

  // filter theo category sản phẩm
  if (categoryId) {
    query.category = categoryId;
  }

  // filter theo khoảng giá trực tiếp
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  // filter theo price category
  if (priceCategoryId) {
    const priceCategory = await Category.findById(priceCategoryId);
    if (priceCategory && priceCategory.type === 'price') {
      query.price = {};
      if (priceCategory.minPrice !== undefined) {
        query.price.$gte = priceCategory.minPrice;
      }
      if (priceCategory.maxPrice !== undefined) {
        query.price.$lte = priceCategory.maxPrice;
      }
    }
  }

  const products = await Product.find(query).populate('category');
  return products.map(cleanProduct);
};

exports.getProductById = async (id) => {
  const product = await Product.findById(id).populate('category');
  if (!product) {
    throw new Error('ProductNotFound');
  }
  return cleanProduct(product);
};

exports.updateProduct = async (id, data) => {
  const updated = await Product.findByIdAndUpdate(
    id,
    data,
    { new: true, runValidators: true }
  );

  if (!updated) {
    throw new Error('ProductNotFound');
  }

  return cleanProduct(updated);
};

exports.deleteProduct = async (id) => {
  const deleted = await Product.findByIdAndDelete(id);
  if (!deleted) {
    throw new Error('ProductNotFound');
  }
};
