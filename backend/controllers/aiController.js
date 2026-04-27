const OpenAI = require("openai");
const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});
const generateInterviewQuestions = async (req, res) => {
  try {
    const { role, experience, topicsToFocus, numberOfQuestions } = req.body;
    if (!role || !experience || !topicsToFocus || !numberOfQuestions) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }
const prompt = `
Generate ${numberOfQuestions} interview questions for a ${experience} level ${role}.
Topics: ${topicsToFocus}
STRICT RULES:
- Return ONLY JSON
- No explanation
- No numbering
- No markdown
- No extra text

Format:
[
  { "question": "Question here", "answer": "Answer here" }
]
`;
    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
    });

    let reply = completion.choices[0].message.content;
    reply = reply
      .replace(/^```json\s*/i, "")
      .replace(/```$/i, "")
      .trim();
  let parsed;
try {
  // Extract JSON array safely
  const jsonMatch = reply.match(/\[\s*{[\s\S]*}\s*\]/);

  if (!jsonMatch) {
    throw new Error("No valid JSON found");
  }

  parsed = JSON.parse(jsonMatch[0]);
  if (!Array.isArray(parsed)) {
    throw new Error("Not an array");
  }

} catch (err) {
  console.log("AI RAW RESPONSE:", reply);

  return res.status(500).json({
    success: false,
    message: "AI returned invalid JSON format",
  });
}
    res.status(200).json(parsed);
  } catch (error) {
    console.error("Groq Error:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
const generateConceptExplanation = async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) {
      return res.status(400).json({
        success: false,
        message: "Question is required",
      });
    }
    const prompt = `Explain this concept clearly: ${question}`;
    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
    });
    const reply = completion.choices[0].message.content;
    res.status(200).json({
      success: true,
      explanation: reply,
    });
  } catch (error) {
    console.error("Groq Error:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
module.exports = {
  generateInterviewQuestions,
  generateConceptExplanation,
};