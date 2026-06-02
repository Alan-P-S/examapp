import Quiz from "../models/quiz.model.js";
import QuizScore from "../models/score.model.js";

export const getBestScores = async (req, res) => {

    try {

        const quizzes = await Quiz.findAll();

        const results = [];

        for (const quiz of quizzes) {

            const bestScore =
                await QuizScore.findOne({
                    where: {
                        quizId: quiz.id
                    },
                    order: [
                        ["percentage", "DESC"]
                    ]
                });

            results.push({
                quizId: quiz.id,
                title: quiz.title,
                subject: quiz.subject,
                bestScore: bestScore
                    ? bestScore.score
                    : 0,
                percentage: bestScore
                    ? bestScore.percentage
                    : 0,
                totalQuestions: bestScore
                    ? bestScore.totalQuestions
                    : quiz.questions.length
            });
        }

        res.json({
            success: true,
            data: results
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
export const submitScore = async (req, res) => {
    try {

        const {
            quizId,
            score,
            totalQuestions
        } = req.body;

        const quiz = await Quiz.findByPk(quizId);

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: "Quiz not found"
            });
        }

        const percentage =
            Number(
                ((score / totalQuestions) * 100)
                .toFixed(2)
            );

        const attempt = await QuizScore.create({
            quizId,
            score,
            totalQuestions,
            percentage
        });

        res.status(201).json({
            success: true,
            message: "Score saved",
            data: attempt
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
export const createQuiz = async (req, res) => {
    try {

        const {
            title,
            subject,
            description,
            questions
        } = req.body;

        if (!title || !questions) {
            return res.status(400).json({
                success: false,
                message: "Title and questions are required"
            });
        }

        const quiz = await Quiz.create({
            title,
            subject,
            description,
            questions
        });

        res.status(201).json({
            success: true,
            message: "Quiz created successfully",
            data: quiz
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


/**
 * Get All Quizzes
 * GET /api/quizzes
 */
export const getAllQuizzes = async (req, res) => {
    try {

        const quizzes = await Quiz.findAll({
            order: [["createdAt", "DESC"]]
        });

        res.status(200).json({
            success: true,
            count: quizzes.length,
            data: quizzes
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


/**
 * Get Quiz By ID
 * GET /api/quizzes/:id
 */
export const getQuizById = async (req, res) => {
    try {

        const quiz = await Quiz.findByPk(req.params.id);

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: "Quiz not found"
            });
        }

        res.status(200).json({
            success: true,
            data: quiz
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};