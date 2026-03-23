import { knowledgeBase } from "../data/knowledgeBase.js";

export const getRelevantDocs = (query) => {
  return knowledgeBase.filter(doc =>
    query.toLowerCase().includes("payment") && doc.text.toLowerCase().includes("payment")
  );
};