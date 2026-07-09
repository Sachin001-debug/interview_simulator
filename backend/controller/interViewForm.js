import { pool } from "../config/db.js";

export const registerForm = async (req, res) => {
  try {
    const { role, experienceLevel, difficulty } = req.body;
    const userId = req.user?.userId;   // from middleware

    // Validation
    if (!role || !experienceLevel || !difficulty ||  !userId) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const query = `
     INSERT INTO interview_sessions
(user_id, role, experience_level, difficulty, status, updated_at)
VALUES
(?, ?, ?, ?, 'pending', NOW())
ON DUPLICATE KEY UPDATE
    role = VALUES(role),
    experience_level = VALUES(experience_level),
    difficulty = VALUES(difficulty),
    status = 'pending',
    updated_at = NOW();
    `;

    const values = [userId, role, experienceLevel, difficulty];

    const [result] = await pool.execute(query, values);

    const isUpdate = result.affectedRows > 1 || result.changedRows > 0;

    res.status(200).json({
      success: true,
      message: isUpdate 
        ? "Interview settings updated successfully" 
        : "New interview session created successfully",
      data: {
        userId,
        role,
        experienceLevel,
        difficulty,

      }
    });

  } catch (err) {
    console.error("Error saving interview form:", err);
    res.status(500).json({
      success: false,
      message: "Failed to save interview settings"
    });
  }
};