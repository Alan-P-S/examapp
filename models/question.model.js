import { DataTypes } from "sequelize";
import sequelize from "../lib/db.js";

const Question = sequelize.define(
  "Question",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    subject: {
      type: DataTypes.ENUM(
        "electrical",
        "electronics",
        "civil",
        "mechanical",
        "mechanics",
        "programming",
        "mathematics"
      ),
      allowNull: false,
    },

    question: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    // Optional image URL from Cloudinary
    imageUrl: {
      type: DataTypes.STRING(2048),
      allowNull: true,
    },

    options: {
      type: DataTypes.JSON,
      allowNull: false,
      validate: {
        isValidOptions(value) {
          if (!Array.isArray(value) || value.length !== 4) {
            throw new Error("Exactly 4 options are required.");
          }
        },
      },
    },

    // 0 = A, 1 = B, 2 = C, 3 = D
    correctAnswer: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
        max: 3,
      },
    },

    remarks: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "questions",
    timestamps: true,
  }
);

export default Question;