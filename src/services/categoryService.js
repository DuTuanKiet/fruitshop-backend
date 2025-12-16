const Category = require('../models/category');

exports.createCategory = async (data) => {
  const { name, type, minPrice, maxPrice } = data;

  if (!name || !type) {
    throw new Error('Name và type bắt buộc');
  }

  if (type === 'price' && (minPrice === undefined || maxPrice === undefined)) {
    throw new Error('Price category cần minPrice và maxPrice');
  }

  const exists = await Category.findOne({ name });
  if (exists) {
    throw new Error('Category đã tồn tại');
  }

  const category = new Category({ name, type, minPrice, maxPrice });
  await category.save();

  return category;
};

exports.getCategories = async (type) => {
  const query = type ? { type } : {};
  return Category.find(query);
};

exports.getCategoryById = async (id) => {
  const category = await Category.findById(id);
  if (!category) {
    throw new Error('CategoryNotFound');
  }
  return category;
};

exports.updateCategory = async (id, data) => {
  const category = await Category.findByIdAndUpdate(id, data, { new: true });
  if (!category) {
    throw new Error('CategoryNotFound');
  }
  return category;
};

exports.deleteCategory = async (id) => {
  const category = await Category.findByIdAndDelete(id);
  if (!category) {
    throw new Error('CategoryNotFound');
  }
  return;
};
