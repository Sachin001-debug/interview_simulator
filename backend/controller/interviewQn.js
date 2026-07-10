import { pool } from "../config/db.js";
import { ai } from "../ai/gemini.js";

export const generateQuestions = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Fetch interview
    const [rows] = await pool.execute(
      `SELECT
        role,
        experience_level,
        difficulty
      FROM interview_sessions
      WHERE user_id = ?`,
      [userId],
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Interview session not found.",
      });
    }

    const interview = rows[0];

    const prompt = `
            You are a Senior Technical Interviewer.

            Generate exactly 10 TECHNICAL interview questions for a ${interview.role}.

            Candidate Experience Level:
            ${interview.experience_level}

            Difficulty:
            ${interview.difficulty}

            Rules:
            1. Questions MUST be about the technologies used by a ${interview.role}.
            2. Do NOT generate philosophical, behavioral, personality, abstract, or theoretical questions.
            3. Do NOT ask HR questions.
            4. Only ask practical software engineering questions.
            5. Questions should match the candidate's experience level.
            6. Return EXACTLY 10 questions.
            7. Return ONLY valid JSON.
            8. Do NOT wrap the JSON in markdown.

            Format:
            [
            {
                "question": "..."
            }
            ]
            `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    // Get Gemini response
    let text = response.text;

    // Remove markdown if Gemini returns ```json
    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const questions = JSON.parse(text);

    res.status(200).json({
      success: true,
      questions,
    });
  } catch (err) {
    console.error("Generate Questions Error:", err);

    res.status(500).json({
      success: false,
      message: "Failed to generate questions",
    });
  }
};

export const checkAnswers = async (req, res) => {
  try {
    const { questions, answers } = req.body;

    if (!questions || !answers) {
      return res.status(400).json({
        success: false,
        message: "Questions and answers are required",
      });
    }

    const prompt = `
            You are a Senior Technical Interviewer.

            Evaluate each interview answer.

            For every answer:

            - Give score out of 10
            - Explain what is good
            - Explain what is missing
            - Give the ideal answer briefly

            Return ONLY valid JSON.

            Questions:
            ${JSON.stringify(questions)}

            Answers:
            ${JSON.stringify(answers)}

            Return format:

            {
              "results":[
                {
                  "question":"",
                  "score":8,
                  "feedback":"",
                  "idealAnswer":""
                }
              ],
              "overallScore":80,
              "summary":""
            }
            `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    let text = response.text;

    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(text);

    return res.json({
      success: true,
      result,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Failed to evaluate answers",
    });
  }
};
