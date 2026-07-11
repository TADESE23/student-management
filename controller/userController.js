const bcrypt = require("bcrypt");
const dbConnection = require("../db/dbConfig");
const jwt = require("jsonwebtoken");

async function register(req, res) {
  const { username, role } = req.body;

  if (!username || !role) {
    return res.status(400).json({ msg: "Please provide all fields" });
  }

  try {
    const [existing] = await dbConnection.query(
      "SELECT user_id FROM users WHERE username=?",
      [username]
    );
    if (existing.length > 0)
      return res.status(400).json({ msg: "User already exists" });

    const defaultPassword = "ChangeMe123"; // default password
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    await dbConnection.query(
      "INSERT INTO users (username, password, role, must_change_password) VALUES (?, ?, ?, TRUE)",
      [username, hashedPassword, role]
    );

    res
      .status(201)
      .json({ msg: "User created successfully with default password" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
}

async function login(req, res) {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ msg: "Provide all fields" });

  try {
    const [users] = await dbConnection.query(
      "SELECT user_id, password, must_change_password, role FROM users WHERE username=?",
      [username]
    );
    const user = users[0];
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    if (user.must_change_password) {
      return res
        .status(200)
        .json({ must_change_password: true, user_id: user.user_id });
    }

    const token = jwt.sign(
      { user_id: user.user_id, role: user.role },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );
    res.json({ msg: "Login successful", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
}

async function checkUser(req, res) {
  const username = req.user.username;
  const user_id = req.user.user_id;
  res.status(200).json({ msg: "user is authenticated", username, user_id });
}

const listUsers = async (req, res) => {
  try {
    const { role } = req.query;
    let query = "SELECT user_id, username, role FROM users";
    const params = [];
    if (role) {
      query += " WHERE role = ?";
      params.push(role);
    }
    const [users] = await dbConnection.query(query, params);
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};
async function changePassword(req, res) {
  const { user_id } = req.params;
  const { new_password } = req.body;

  if (!new_password || new_password.length < 6)
    return res
      .status(400)
      .json({ msg: "Password must be at least 6 characters" });

  try {
    const hashed = await bcrypt.hash(new_password, 10);
    await dbConnection.query(
      "UPDATE users SET password=?, must_change_password=FALSE WHERE user_id=?",
      [hashed, user_id]
    );
    res.json({ msg: "Password updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
}

async function resetPassword(req, res) {
  const { user_id } = req.params;
  const defaultPassword = "ChangeMe123";
  const hashed = await bcrypt.hash(defaultPassword, 10);

  try {
    await dbConnection.query(
      "UPDATE users SET password=?, must_change_password=TRUE WHERE user_id=?",
      [hashed, user_id]
    );
    res.json({ msg: "Password reset to default successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
}

module.exports = {
  register,
  login,
  checkUser,
  listUsers,
  changePassword,
  resetPassword,
};
