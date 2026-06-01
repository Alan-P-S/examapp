// routes/tokenRoutes.js
import express from 'express'
import { addToken, claimReward, getTokenCount, getTransactionHistory } from '../controller/token.controller.js';
const router = express.Router();

router.get('/tokens', getTokenCount);
router.post('/add-token', addToken);
router.get('/transactions', getTransactionHistory);
router.post('/claim-reward', claimReward);

export default router;