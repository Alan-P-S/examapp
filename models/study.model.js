import { DataTypes } from "sequelize";
import sequelize from "../lib/db.js";
    const StudySession = sequelize.define("StudySession", {

        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        durationSeconds: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        sessionDate: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        }

    });

    export default StudySession

