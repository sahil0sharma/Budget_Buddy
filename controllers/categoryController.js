const Category = require('../models/Category');

const PREDEFINED = [
  { name: 'Food', icon: '🍔', color: '#f59e0b', type: 'expense', isCustom: false },
  { name: 'Travel', icon: '✈️', color: '#3b82f6', type: 'expense', isCustom: false },
  { name: 'Bills', icon: '📄', color: '#ef4444', type: 'expense', isCustom: false },
  { name: 'Entertainment', icon: '🎬', color: '#8b5cf6', type: 'expense', isCustom: false },
  { name: 'Health', icon: '💊', color: '#10b981', type: 'expense', isCustom: false },
  { name: 'Shopping', icon: '🛍️', color: '#ec4899', type: 'expense', isCustom: false },
  { name: 'Salary', icon: '💰', color: '#22c55e', type: 'income', isCustom: false },
  { name: 'Freelance', icon: '💻', color: '#06b6d4', type: 'income', isCustom: false },
  { name: 'Investment', icon: '📈', color: '#a855f7', type: 'income', isCustom: false }
];

exports.getCategories = async (req, res, next) => {
  try {
    let categories = await Category.find({ user: req.user._id });
    if (categories.length === 0) {
      categories = await Category.insertMany(PREDEFINED.map(c => ({ ...c, user: req.user._id })));
    }
    res.json({ success: true, data: [...PREDEFINED, ...categories.filter(c => c.isCustom)] });
  } catch (err) { next(err); }
};

exports.createCategory = async (req, res, next) => {
  try {
    const category = await Category.create({ ...req.body, user: req.user._id, isCustom: true });
    res.status(201).json({ success: true, data: category });
  } catch (err) { next(err); }
};

exports.deleteCategory = async (req, res, next) => {
  try {
    await Category.findOneAndDelete({ _id: req.params.id, user: req.user._id, isCustom: true });
    res.json({ success: true, message: 'Category deleted' });
  } catch (err) { next(err); }
};
