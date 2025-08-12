// routes/authRoutes.js
const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");
const validateUser = require("../middlewares/validateUser");

// Route inscription avec validation
router.post("/register", validateUser, register);

// Route connexion (ici on peut aussi faire un middleware spécifique)
router.post("/login", login);

module.exports = router;
