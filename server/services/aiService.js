import axios from "axios";

export const generateResponse = async (query, docs) => {
  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant", 
        messages: [
          {
            role: "system",
            content: "You are a helpful customer support AI.",
          },
          {
            role: "user",
            content: `User issue: ${query}\nContext: ${JSON.stringify(docs)}`,
          },
        ],
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("GROQ ERROR:", error.response?.data || error.message);
    throw error;
  }
};
