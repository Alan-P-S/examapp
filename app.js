import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import questionRoutes from "./routes/question.route.js";


import sequelize from "./lib/db.js";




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
  try {

    await sequelize.authenticate();

    console.log(
      "✅ MySQL Connection Successful"
    );

    await sequelize.sync({
      alter: true,
    });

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