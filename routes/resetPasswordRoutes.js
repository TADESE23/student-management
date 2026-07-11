// routes/resetPasswordRoutes.js
const express = require("express");
const { resetPassword } = require("../controller/resetPasswordController");
const router = express.Router();

router.put("/:id", resetPassword);

module.exports = router;
