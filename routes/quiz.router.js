import express from "express";
import { createQuiz,getAllQuizzes,getBestScores,getQuizById, submitScore } from "../controller/quiz.controller.js";

const router = express.Router();

router.post("/", createQuiz);

router.get("/", getAllQuizzes);

router.get("/:id", getQuizById);

router.post("/scores/submit", submitScore);

router.get("/scores/best", getBestScores);

export default router;