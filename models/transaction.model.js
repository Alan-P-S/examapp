// models/TokenTransaction.js
import { DataTypes } from "sequelize";
import sequelize from "../lib/db.js";

const TokenTransaction = sequelize.define('TokenTransaction', {
  type: {
    type: DataTypes.ENUM('EARN', 'SPEND'),
    allowNull: false
  },

  amount: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  description: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'token_transactions',
  timestamps: true
});

export default TokenTransaction;