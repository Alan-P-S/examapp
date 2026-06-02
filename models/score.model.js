import { DataTypes } from "sequelize";
import sequelize from "../lib/db.js";
const QuizScore = sequelize.define("QuizScore", {

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    score: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    totalQuestions: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    percentage: {
        type: DataTypes.FLOAT,
        allowNull: false
    },

    completedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }

}, {
    tableName: "quiz_scores",
    timestamps: false
});

export default QuizScore;