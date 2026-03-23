import express from "express";
import { analyzeTicket } from "../controllers/ticketController.js";

const router = express.Router();

router.post("/analyze", analyzeTicket);

export default router;