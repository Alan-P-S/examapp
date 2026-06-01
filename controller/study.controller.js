import StudySession from "../models/study.model.js";

/*
POST /api/study-session
*/

export const saveStudySession = async (req, res) => {

    try {

        const { durationSeconds } = req.body;

        if (!durationSeconds) {

            return res.status(400).json({
                message: "durationSeconds is required"
            });

        }

        const session =
            await StudySession.create({

                durationSeconds

            });

        res.status(201).json({
            message: "Study session saved",
            session
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Failed to save study session"
        });

    }

};

/*
GET /api/study-session
*/

export const getStudySessions = async (req, res) => {

    try {

        const sessions =
            await StudySession.findAll({

                order: [
                    ["sessionDate", "DESC"]
                ]

            });

        res.json(sessions);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Failed to fetch study sessions"
        });

    }

};