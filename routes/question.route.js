import express from "express";
import {
  createQuestion,
  getQuestionsBySubject,
} from "../controller/question.controller.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/create",  upload.single("image"),
  createQuestion);

router.get("/:subject", getQuestionsBySubject);

export default router;