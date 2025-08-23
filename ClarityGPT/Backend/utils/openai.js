import "dotenv/config";

const getOpenAIAPIResponse = async(message) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
         parts: [{ text: message }]  // use the function parameter
        }
      ]
    }),
  };

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      options
    );

    const data = await response.json();

    if (data.candidates && data.candidates.length > 0) {
      return data.candidates[0].content.parts[0].text;
    } else {
      throw new Error("No response candidates found");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return null; // or rethrow: throw error;
  }
};

export default getOpenAIAPIResponse;