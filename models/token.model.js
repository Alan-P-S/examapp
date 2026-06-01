// models/Token.js
import { DataTypes } from "sequelize";
import sequelize from "../lib/db.js";
const Token = sequelize.define('Token', {
  balance: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  }
}, {
  tableName: 'tokens',
  timestamps: true
});

export default Token;