import { DataTypes } from "sequelize";
import sequelize from "../lib/db.js";

const Quiz = sequelize.define("Quiz", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    subject: {
        type: DataTypes.STRING,
        allowNull: true
    },

    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    questions: {
        type: DataTypes.JSON,
        allowNull: false
    },

    isPublished: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }

}, {
    tableName: "quizzes",
    timestamps: true
});

export default Quiz;