const User = require("../models/User");
const Leave = require("../models/Leave");

const getDashboard = async (req, res) => {
    try {
        const totalEmployees = await User.countDocuments({
            role: "employee"
        });

        const totalLeaves = await Leave.countDocuments();

        const pendingLeaves = await Leave.countDocuments({
            status: "Pending"
        });

        const approvedLeaves = await Leave.countDocuments({
            status: "Approved"
        });

        const rejectedLeaves = await Leave.countDocuments({
            status: "Rejected"
        });

        res.status(200).json({
            totalEmployees,
            totalLeaves,
            pendingLeaves,
            approvedLeaves,
            rejectedLeaves
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch dashboard"
        });
    }
};

const getEmployees = async (req, res) => {
    try {
        const employees = await User.find({
            role: "employee"
        }).select("-password");

        res.status(200).json(employees);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch employees"
        });
    }
};

module.exports = {
    getDashboard,
    getEmployees
};