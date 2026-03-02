const Account = require('../models/Account');

exports.getAccounts = async (req, res, next) => {
  try {
    const accounts = await Account.find({ user: req.user._id });
    res.json({ success: true, data: accounts });
  } catch (err) { next(err); }
};

exports.createAccount = async (req, res, next) => {
  try {
    const account = await Account.create({ ...req.body, user: req.user._id });
    res.status(201).json({ success: true, data: account });
  } catch (err) { next(err); }
};

exports.updateAccount = async (req, res, next) => {
  try {
    const account = await Account.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!account) return res.status(404).json({ success: false, message: 'Account not found' });
    res.json({ success: true, data: account });
  } catch (err) { next(err); }
};

exports.deleteAccount = async (req, res, next) => {
  try {
    await Account.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ success: true, message: 'Account deleted' });
  } catch (err) { next(err); }
};
