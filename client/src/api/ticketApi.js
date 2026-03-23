import axios from "axios";

const BASE_URL = "http://localhost:5000/api/ticket";

export const analyzeTicket = async (query) => {
  const res = await axios.post(`${BASE_URL}/analyze`, { query });
  return res.data;
};