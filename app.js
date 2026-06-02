import express from "express";
import dotenv from "dotenv";
import cron from "node-cron";
import cors from "cors";
import questionRoutes from "./routes/question.route.js";
import tokenRoute from "./routes/token.route.js"
import studyRoutes from "./routes/study.route.js"
import sequelize, { connectDB, syncDatabase } from "./lib/db.js";
import quizRoutes from "./routes/quiz.router.js"
import { associate } from "./lib/relation.js";



const app = express();

app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

/*
Routes
*/
app.use(
  "/api/questions",
  questionRoutes
);
app.use(
  "/api/study",
  studyRoutes
);
app.use(
  "/api/token",
  tokenRoute
);

app.use("/api/quizzes", quizRoutes);


/*
Health Check
*/
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "MCQ API Running",
  });
});

/*
Start Server
*/
const startServer = async () => {
    // Run every 5 minutes
    cron.schedule("*/5 * * * *", async () => {
      try {
        const response = await fetch(
          "https://examapp-vsch.onrender.com"
        );

        console.log(
          `🏓 Self Ping Success: ${new Date().toISOString()} Status: ${response.status}`
        );
      } catch (error) {
        console.error(
          "❌ Self Ping Failed:",
          error.message
        );
      }
    });

    console.log("⏰ Cron job started");
  try {

    await connectDB();
    syncDatabase();
    associate();
    console.log(
      "✅ MySQL Connection Successful"
    );
    
    console.log(
      "✅ Database Synced"
    );

    app.listen(
      process.env.PORT,
      () => {
        console.log(
          `🚀 Server running on port ${process.env.PORT}`
        );
      }
    );

  } catch (error) {

    console.error(
      "❌ Failed to start server"
    );

    console.error(error);

    process.exit(1);
  }
};

startServer();