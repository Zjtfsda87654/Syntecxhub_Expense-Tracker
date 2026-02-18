const {
  addExpenses,
  fetchExpenseById,
  deleteExpense,
} = require('../Controllers/ExpensesController');

const router = require('express').Router();

router.post('/', addExpenses);
router.get('/', fetchExpenseById);
router.delete('/:expenseId', deleteExpense);
module.exports = router;
