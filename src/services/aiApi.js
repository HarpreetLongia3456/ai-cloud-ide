import axios from "axios";

export const getAISuggestion = async (
  code,
  language
) => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/ai/suggest",
      {
        code,
        language,
      }
    );

    return response.data.suggestion;
  } catch (error) {
    console.error(
      "Frontend AI Error:",
      error.response?.data || error.message
    );

    return "AI request failed";
  }
};