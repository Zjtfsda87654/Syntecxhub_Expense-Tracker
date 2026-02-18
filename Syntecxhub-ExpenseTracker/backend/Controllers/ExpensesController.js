const UserModel = require('../Models/User');

const addExpenses = async (req, res) => {
  try {
    const body = req.body;
    const { _id } = req.user;

    if (!body || Object.keys(body).length === 0) {
      return res.status(400).json({
        message: 'Expense data is required',
        success: false,
      });
    }

    const userData = await UserModel.findByIdAndUpdate(
      _id,
      {
        $push: { expenses: body },
      },
      { new: true },
    );

    if (!userData) {
      return res.status(404).json({
        message: 'User not found',
        success: false,
      });
    }

    return res.status(201).json({
      message: 'Expense added successfully',
      success: true,
      data: userData.expenses,
    });
  } catch (err) {
    console.error('Add Expense Error:', err);

    return res.status(500).json({
      message: 'Something went wrong',
      success: false,
      error: err.message,
    });
  }
};

const fetchExpenseById = async (req, res) => {
  try {
    const { _id } = req.user;

    const userData = await UserModel.findById(_id).select('expenses');

    if (!userData) {
      return res.status(404).json({
        message: 'User not found',
        success: false,
      });
    }

    return res.status(201).json({
      message: 'Fetched Expense successfully',
      success: true,
      data: userData.expenses,
    });
  } catch (err) {
    console.error('Add Expense Error:', err);

    return res.status(500).json({
      message: 'Something went wrong',
      success: false,
      error: err.message,
    });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const { _id } = req.user;
    const { expenseId } = req.params;

    const userData = await UserModel.findByIdAndUpdate(
      _id,
      {
        $pull: {
          expenses: { _id: expenseId },
        },
      },
      { new: true },
    );

    return res.status(200).json({
      message: 'Expense deleted successfully',
      success: true,
      data: userData.expenses,
    });
  } catch (err) {
    console.error('Delete Expense Error:', err);

    return res.status(500).json({
      message: 'Something went wrong',
      success: false,
      error: err.message,
    });
  }
};

module.exports = {
  addExpenses,
  fetchExpenseById,
  deleteExpense,
};
