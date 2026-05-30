import Question from "../models/question.model.js";
import cloudinary from "../lib/cloudinary.js";
import streamifier from "streamifier";

export const getQuestionsBySubject = async (req, res) => {
  try {
    const { subject } = req.params;

    const questions = await Question.findAll({
      where: {
        subject,
      },
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      count: questions.length,
      data: questions,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch questions",
      error: error.message,
    });
  }
};


export const createQuestion = async (req, res) => {
  try {
    const {
      subject,
      question,
      correctAnswer,
      remarks,
    } = req.body;

    let { options } = req.body;

    // If options arrive as JSON string from FormData
    if (typeof options === "string") {
      options = JSON.parse(options);
    }

    let imageUrl = null;

    // Upload image if provided
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "questions",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

      imageUrl = result.secure_url;
    }

    if (
      !subject ||
      !question ||
      !options ||
      correctAnswer === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Required fields are missing",
      });
    }

    if (!Array.isArray(options) || options.length !== 4) {
      return res.status(400).json({
        success: false,
        message: "Exactly 4 options are required",
      });
    }

    const savedQuestion = await Question.create({
      subject,
      question,
      imageUrl,
      options,
      correctAnswer: Number(correctAnswer),
      remarks,
    });

    return res.status(201).json({
      success: true,
      message: "Question created successfully",
      data: savedQuestion,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to create question",
      error: error.message,
    });
  }
};