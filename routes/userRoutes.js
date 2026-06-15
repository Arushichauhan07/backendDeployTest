const express = require("express");
const router = express.Router()

const { createUser, loginUser, fetchUserDetails } = require("../controllers/userController")
const isAuthenticated = require("../middlewares/authMiddleware");

router.post("/register", createUser)
router.post("/login", loginUser)
router.get("/userdetails", isAuthenticated, fetchUserDetails)

module.exports = router