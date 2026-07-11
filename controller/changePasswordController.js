const db = require("../db/dbConfig");
const bcrypt = require("bcrypt");

const changePassword = async (req, res) => {
  const { id } = req.params;
  const { current_password, new_password } = req.body;

  if (!current_password || !new_password)
    return res.status(400).json({ msg: "Both passwords are required" });

  try {
    // get the current password hash
    const [rows] = await db.query(
      "SELECT password FROM users WHERE user_id=?",
      [id]
    );

    if (rows.length === 0)
      return res.status(404).json({ msg: "User not found" });

    const user = rows[0];

    const match = await bcrypt.compare(current_password, user.password);
    if (!match)
      return res.status(400).json({ msg: "Current password incorrect" });

    const hashedPassword = await bcrypt.hash(new_password, 10);

    await db.query("UPDATE users SET password=? WHERE user_id=?", [
      hashedPassword,
      id,
    ]);

    res.json({ msg: "Password changed successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = { changePassword };
