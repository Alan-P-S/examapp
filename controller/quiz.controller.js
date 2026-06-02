import Quiz from "../models/quiz.model.js";

/**
 * Create Quiz
 * POST /api/quizzes
 */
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