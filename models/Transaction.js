const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true },
  amount: { type: Number, required: true, min: 0 },
  type: { type: String, enum: ['income', 'expense'], required: true },
  category: { type: String, required: true },
  account: { type: mongoose.Schema.Types.ObjectId, ref: 'Account' },
  accountName: { type: String, default: 'Cash' },
  date: { type: Date, default: Date.now },
  notes: { type: String, default: '' },
  isRecurring: { type: Boolean, default: false },
  recurringFrequency: { type: String, enum: ['weekly', 'monthly', 'yearly', null], default: null },
  tags: [{ type: String }]
}, { timestamps: true });

transactionSchema.index({ user: 1, date: -1 });
transactionSchema.index({ user: 1, category: 1 });
transactionSchema.index({ user: 1, type: 1 });

module.exports = mongoose.model('Transaction', transactionSchema);
