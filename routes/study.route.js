import express from 'express'
import { saveStudySession,getStudySessions } from '../controller/study.controller.js';
    
const router = express.Router();


router.post(
    "/study-session",
    saveStudySession
);

router.get(
    "/study-session",
    getStudySessions
);

export default router;