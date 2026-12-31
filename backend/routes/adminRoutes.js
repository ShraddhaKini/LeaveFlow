const express = require("express");

const {
    getDashboard,
    getEmployees
} = require("../controllers/adminController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
    "/dashboard",
    protect,
    adminOnly,
    getDashboard
);

router.get(
    "/employees",
    protect,
    adminOnly,
    getEmployees
);

module.exports = router;