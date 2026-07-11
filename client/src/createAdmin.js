// createAdmin.js
const bcrypt = require("bcrypt");
const dbConnection = require("./db/dbConfig");

async function createAdmin() {
  try {
    const username = "admin";
    const password = "admin123";
    const role = "admin";

    // Check if admin already exists
    const [existingAdmin] = await dbConnection.query(
      "SELECT * FROM users WHERE username = ?",
      [username]
    );

    if (existingAdmin.length > 0) {
      console.log("Admin user already exists");
      return;
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create admin user
    await dbConnection.query(
      "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
      [username, hashedPassword, role]
    );

    console.log("Admin user created successfully");
    console.log("Username: admin");
    console.log("Password: admin123");
  } catch (error) {
    console.error("Error creating admin user:", error);
  }
}

createAdmin();
