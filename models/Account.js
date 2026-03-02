const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, trim: true },
  type: { type: String, enum: ['cash', 'bank', 'credit_card', 'investment', 'other'], default: 'bank' },
  balance: { type: Number, default: 0 },
  color: { type: String, default: '#6366f1' },
  icon: { type: String, default: '💳' },
  isDefault: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Account', accountSchema);
