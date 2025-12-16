const categoryService = require('../services/categoryService');

// Admin
exports.createCategory = async (req, res) => {
  try {
    const category = await categoryService.createCategory(req.body);
    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// User / Admin
exports.getCategories = async (req, res) => {
  try {
    const categories = await categoryService.getCategories(req.query.type);
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCategoryById = async (req, res) => {
  try {
    const category = await categoryService.getCategoryById(req.params.id);
    res.json(category);
  } catch (err) {
    if (err.message === 'CategoryNotFound') {
      res.status(404).json({ error: 'Category not found' });
    } else {
      res.status(500).json({ error: err.message });
    }
  }
};

// Admin
exports.updateCategory = async (req, res) => {
  try {
    const category = await categoryService.updateCategory(
      req.params.id,
      req.body
    );
    res.json(category);
  } catch (err) {
    if (err.message === 'CategoryNotFound') {
      res.status(404).json({ error: 'Category not found' });
    } else {
      res.status(400).json({ error: err.message });
    }
  }
};

// Admin
exports.deleteCategory = async (req, res) => {
  try {
    await categoryService.deleteCategory(req.params.id);
    res.json({ message: 'Category deleted successfully' });
  } catch (err) {
    if (err.message === 'CategoryNotFound') {
      res.status(404).json({ error: 'Category not found' });
    } else {
      res.status(500).json({ error: err.message });
    }
  }
};
