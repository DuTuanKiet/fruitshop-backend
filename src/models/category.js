const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, 
  type: { type: String, enum: ['product', 'price'], required: true }, 
  minPrice: { type: Number }, 
  maxPrice: { type: Number }, 
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);