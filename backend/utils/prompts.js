// const questionAnswerPrompt = (
//   role,
//   experience,
//   topicsToFocus,
//   numberofQuestions,
// ) =>(
//   `You are an interviewer for a ${role} role. The candidate has ${experience} years of experience. Focus on the following topics during the interview: ${topicsToFocus.join(", ")}. Generate a set of ${numberofQuestions} interview questions that are relevant to the role and the candidate's experience.
//   For each question, provide a detailed answer that a strong candidate might give. The questions should cover a range of difficulties, from basic to advanced, and should test both theoretical knowledge and practical skills. Format the output as a JSON array, where each element is an object with the following structure:
//   [
//   {
//     "question": "The interview question goes here",
//     "answer": "A detailed answer to the question goes here"
//   },
//   ...]
//   Ensure that the questions are clear and concise, and that the answers are comprehensive and demonstrate a deep understanding of the topics.`
// )
// const conceptExplanationPrompt = (question)=>(`You are an AI trained to generate detailed explanations for interview questions. A candidate has just answered the following interview question: "${question}". The candidate's answer is not provided, but you need to generate a comprehensive explanation of the key concepts and principles that are relevant to this question.
//   if the question is related to a specific programming language, framework, or technology, include explanations of the relevant syntax, features, and best practices. If the question is more theoretical, provide an in-depth explanation of the underlying concepts and theories.
//   keep the formatting very clear 
//   - return the result as a JSON object with the following format:
//   {
//   "title": "Short title summarizing the concept",
//   "explanation": "Explanation here."}
//   Important: Do Not add any extra text.Only return valid JSON.`)
//   const conceptExplainPrompt = (question)=>(`You are an AI trained to generate detailed explanations for interview questions. A candidate has just answered the following interview question: "${question}". The candidate's answer is not provided, but you need to generate a comprehensive explanation of the key concepts and principles that are relevant to this question.
//   keep the formatting very clear 
//   - return the result as a JSON object with the following format:
//   {
//   "title": "Short title summarizing the concept",
//   "explanation": "Explanation here."}
//   Important: Do Not add any extra text.Only return valid JSON.`);
//   module.exports={questionAnswerPrompt,conceptExplanationPrompt};
const questionAnswerPrompt = (
  role,
  experience,
  topicsToFocus,
  numberOfQuestions
) => (
  `You are an interviewer for a ${role} role. The candidate has ${experience} years of experience. 
Focus on the following topics: ${
    Array.isArray(topicsToFocus)
      ? topicsToFocus.join(", ")
      : topicsToFocus
  }.

Generate ${numberOfQuestions} interview questions.

Return ONLY JSON:
[
  {
    "question": "Question here",
    "answer": "Answer here"
  }
]`
);

const conceptExplainPrompt = (question) => (
  `Explain this interview question clearly:

"${question}"

Return ONLY JSON:
{
  "title": "Short title",
  "explanation": "Detailed explanation"
}`
);

module.exports = {
  questionAnswerPrompt,
  conceptExplainPrompt
};