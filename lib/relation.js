import Quiz from "../models/quiz.model.js";
import QuizScore from "../models/score.model.js";


export const associate = ()=>{
    Quiz.hasMany(QuizScore, {
    foreignKey: "quizId",
    onDelete: "CASCADE"
});

QuizScore.belongsTo(Quiz, {
    foreignKey: "quizId"
});
} 
