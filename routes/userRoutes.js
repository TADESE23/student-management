const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const {
  register,
  login,
  checkUser,
  listUsers,
  changePassword,
  resetPassword,
} = require("../controller/userController");

// Public routes
router.post("/register", register);
router.post("/login", login);

// Protected routes
router.get("/check", protect, checkUser);
router.get("/", protect, listUsers); // Only authenticated users can list users
router.put("/change-password/:user_id", protect, changePassword);
router.put("/reset-password/:user_id", protect, resetPassword);

module.exports = router;
