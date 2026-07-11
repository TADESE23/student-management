const mysql2 = require("mysql2");
require("dotenv").config();

const dbConnection = mysql2.createPool({
  host: "localhost",
  user: "tadese",
  password: "123456",
  database: "stud_db",
  connectionLimit: 10,
});

dbConnection.execute("SELECT 'test' AS result", (err, result) => {
  if (err) {
    console.error("DB Error:", err.message);
  } else {
    console.log("DB Test Result:", result);
  }
});

module.exports = dbConnection.promise();
