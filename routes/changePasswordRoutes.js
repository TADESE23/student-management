// routes/changePasswordRoutes.js
const express = require("express");
const { changePassword } = require("../controller/changePasswordController");
const router = express.Router();

// PUT /api/change-password/:id
router.put("/:id", changePassword);

module.exports = router;
