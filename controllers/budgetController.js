const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');

exports.getBudgets = async (req, res, next) => {
  try {
    const { month, year } = req.query;
    const m = parseInt(month) || new Date().getMonth() + 1;
    const y = parseInt(year) || new Date().getFullYear();

    const budgets = await Budget.find({ user: req.user._id, month: m, year: y });
    const start = new Date(y, m - 1, 1), end = new Date(y, m, 0, 23, 59, 59);

    const spentData = await Transaction.aggregate([
      { $match: { user: req.user._id, type: 'expense', date: { $gte: start, $lte: end } } },
      { $group: { _id: '$category', spent: { $sum: '$amount' } } }
    ]);

    const spentMap = spentData.reduce((acc, item) => ({ ...acc, [item._id]: item.spent }), {});
    const enriched = budgets.map(b => ({ ...b.toObject(), spent: spentMap[b.category] || 0 }));

    res.json({ success: true, data: enriched });
  } catch (err) { next(err); }
};

exports.upsertBudget = async (req, res, next) => {
  try {
    const { category, limit, month, year, color } = req.body;
    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, category, month, year },
      { limit, color },
      { upsert: true, new: true, runValidators: true }
    );
    res.status(201).json({ success: true, data: budget });
  } catch (err) { next(err); }
};

exports.deleteBudget = async (req, res, next) => {
  try {
    await Budget.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ success: true, message: 'Budget deleted' });
  } catch (err) { next(err); }
};
