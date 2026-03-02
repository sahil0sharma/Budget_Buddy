const express = require('express');
const router = express.Router();
const { getGoals, createGoal, updateGoal, deleteGoal } = require('../controllers/goalController');
const { protect } = require('../middleware/auth');
router.use(protect);
router.get('/', getGoals).post('/', createGoal);
router.put('/:id', updateGoal).delete('/:id', deleteGoal);
module.exports = router;
