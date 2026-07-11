// controller/resetPasswordController.js
const db = require("../db/dbConfig");
const bcrypt = require("bcrypt");

const resetPassword = async (req, res) => {
  const { id } = req.params;

  try {
    const defaultPassword = "123456";
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    const [result] = await db.query(
      `UPDATE users SET password = ? WHERE user_id = ?`,
      [hashedPassword, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.json({ msg: "Password reset successfully to default (password123)" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = { resetPassword };
