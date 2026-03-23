import { getRelevantDocs } from "../services/ragService.js";
import { generateResponse } from "../services/aiService.js";

export const analyzeTicket = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const docs = await getRelevantDocs(query);

    const aiResponse = await generateResponse(query, docs);

    res.json({
      response: aiResponse,
      context: docs
    });
  } catch (err) {
    console.error("ERROR:", err); 
    res.status(500).json({ error: err.message });
  }
};