const db = require("./db/dbConfig");

async function check() {
  try {
    const [users] = await db.query("SELECT user_id, username, role FROM users LIMIT 10");
    console.log("Users:", users);

    const [students] = await db.query("SELECT student_id, user_id, first_name, last_name FROM students LIMIT 10");
    console.log("Students:", students);

    const [instructors] = await db.query("SELECT instructor_id, user_id, first_name, last_name FROM instructors LIMIT 10");
    console.log("Instructors:", instructors);

    const [courses] = await db.query("SELECT course_id, course_name, instructor_id FROM courses LIMIT 10");
    console.log("Courses:", courses);

    const [enrollments] = await db.query("SELECT * FROM enrollments LIMIT 10");
    console.log("Enrollments:", enrollments);

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

check();
