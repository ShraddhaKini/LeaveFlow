const express = require("express");

const {
    applyLeave,
    getMyLeaves,
    getAllLeaves,
    updateLeaveStatus,
    getLeaveBalance
} = require("../controllers/leaveController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/apply", protect, applyLeave);

router.get("/my-leaves", protect, getMyLeaves);

router.get("/balance", protect, getLeaveBalance);

router.get("/all", protect, adminOnly, getAllLeaves);

router.put("/:id/status", protect, adminOnly, updateLeaveStatus);

module.exports = router;