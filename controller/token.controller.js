// controllers/tokenController.js
import Token from '../models/token.model.js';
import TokenTransaction from '../models/transaction.model.js';

export const claimReward = async (req, res) => {
  try {
    const { rewardName, tokenCost } = req.body;

    if (!tokenCost || tokenCost <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid reward cost'
      });
    }

    const token = await Token.findOne();

    if (!token) {
      return res.status(404).json({
        success: false,
        message: 'Token account not found'
      });
    }

    if (token.balance < tokenCost) {
      return res.status(400).json({
        success: false,
        message: 'Not enough tokens'
      });
    }

    token.balance -= Number(tokenCost);

    await token.save();

    await TokenTransaction.create({
      type: 'SPEND',
      amount: tokenCost,
      description: rewardName || 'Reward Claimed'
    });

    return res.status(200).json({
      success: true,
      message: 'Reward claimed successfully',
      remainingBalance: token.balance
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const addToken = async (req, res) => {
  try {
    const { amount, description } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid token amount'
      });
    }

    let token = await Token.findOne();

    // Create token record if it doesn't exist
    if (!token) {
      token = await Token.create({
        balance: 0
      });
    }

    token.balance += Number(amount);

    await token.save();

    await TokenTransaction.create({
      type: 'EARN',
      amount,
      description: description || 'Token Added'
    });

    return res.status(200).json({
      success: true,
      message: 'Tokens added successfully',
      balance: token.balance
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};


export const getTransactionHistory = async (req, res) => {
  try {
    const transactions = await TokenTransaction.findAll({
      order: [['createdAt', 'DESC']]
    });

    return res.status(200).json({
      success: true,
      count: transactions.length,
      data: transactions
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch transaction history'
    });
  }
};

export const getTokenCount = async (req, res) => {
  try {

    const token = await Token.findOne();

    return res.status(200).json({
      success: true,
      tokens: token ? token.balance : 0
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch token count'
    });
  }
};