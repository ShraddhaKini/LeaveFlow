const express = require("express");

const {
    register,
    login
} = require("../controllers/authController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.get("/profile", protect, (req, res) => {
    res.status(200).json(req.user);
});

router.get(
    "/admin-check",
    protect,
    adminOnly,
    (req, res) => {
        res.status(200).json({
            message: "Admin access granted"
        });
    }
);

module.exports = router;