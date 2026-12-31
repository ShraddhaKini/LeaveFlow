const Leave = require("../models/Leave");
const User = require("../models/User");
const mongoose = require("mongoose");

const applyLeave = async (req, res) => {
    try {
        const { leaveType, startDate, endDate, reason } = req.body;

        if (req.user.role !== "employee") {
            return res.status(403).json({
                message: "Only employees can apply for leave"
            });
        }

        if (!leaveType || !startDate || !endDate ||
            typeof reason !== "string" || !reason.trim()) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const allowedTypes = [
            "Casual Leave",
            "Sick Leave",
            "Annual Leave"
        ];

        if (!allowedTypes.includes(leaveType)) {
            return res.status(400).json({
                message: "Invalid leave type"
            });
        }

        const start = new Date(startDate);
        const end = new Date(endDate);

        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            return res.status(400).json({
                message: "Invalid date"
            });
        }

        if (end < start) {
            return res.status(400).json({
                message: "End date cannot be before start date"
            });
        }

        const totalDays =
            Math.floor((end - start) / 86400000) + 1;

        if (totalDays > req.user.leaveBalance) {
            return res.status(400).json({
                message: "Insufficient leave balance"
            });
        }

        const overlappingLeave = await Leave.findOne({
            employee: req.user._id,
            status: { $in: ["Pending", "Approved"] },
            startDate: { $lte: end },
            endDate: { $gte: start }
        });

        if (overlappingLeave) {
            return res.status(400).json({
                message: "Leave already exists for these dates"
            });
        }

        const leave = await Leave.create({
            employee: req.user._id,
            leaveType,
            startDate: start,
            endDate: end,
            totalDays,
            reason
        });

        res.status(201).json({
            message: "Leave applied successfully",
            leave
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to apply for leave"
        });
    }
};

const getMyLeaves = async (req, res) => {
    try {
        const leaves = await Leave.find({
            employee: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json(leaves);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch leave history"
        });
    }
};

const getAllLeaves = async (req, res) => {
    try {
        const leaves = await Leave.find()
            .populate("employee", "name email leaveBalance")
            .sort({ createdAt: -1 });

        res.status(200).json(leaves);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch leave requests"
        });
    }
};

const updateLeaveStatus = async (req, res) => {
    const session = await mongoose.startSession();

    try {
        const { status, adminRemark } = req.body;

        if (!["Approved", "Rejected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid leave status"
            });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid leave ID"
            });
        }

        let updatedLeave;

        await session.withTransaction(async () => {
            const leave = await Leave.findById(
                req.params.id
            ).session(session);

            if (!leave) {
                throw new Error("Leave not found");
            }

            if (leave.status !== "Pending") {
                throw new Error("Leave already processed");
            }

            if (status === "Approved") {
                const employee = await User.findOneAndUpdate(
                    {
                        _id: leave.employee,
                        leaveBalance: { $gte: leave.totalDays }
                    },
                    {
                        $inc: { leaveBalance: -leave.totalDays }
                    },
                    { new: true, session }
                );

                if (!employee) {
                    throw new Error(
                        "Insufficient leave balance or employee not found"
                    );
                }
            }

            leave.status = status;
            leave.adminRemark =
                typeof adminRemark === "string"
                    ? adminRemark.trim()
                    : "";

            updatedLeave = await leave.save({ session });
        });

        res.status(200).json({
            message: `Leave ${status.toLowerCase()} successfully`,
            leave: updatedLeave
        });
    } catch (error) {
        const knownErrors = [
            "Leave not found",
            "Leave already processed",
            "Insufficient leave balance or employee not found"
        ];

        if (knownErrors.includes(error.message)) {
            return res.status(
                error.message === "Leave not found" ? 404 : 400
            ).json({ message: error.message });
        }

        res.status(500).json({
            message: "Failed to update leave status"
        });
    } finally {
        await session.endSession();
    }
};

const getLeaveBalance = async (req, res) => {
    res.status(200).json({
        name: req.user.name,
        leaveBalance: req.user.leaveBalance
    });
};

module.exports = {
    applyLeave,
    getMyLeaves,
    getAllLeaves,
    updateLeaveStatus,
    getLeaveBalance
};