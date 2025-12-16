const mongoose = require('mongoose');

// Tạo kiểu dữ liệu trong sản phẩm
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String },
  badge: { type: String }, 
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' }
}, 
{ timestamps: true });

module.exports = mongoose.model('Product', productSchema);
