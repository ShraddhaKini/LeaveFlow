const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true,
            select: false
        },
        role: {
            type: String,
            enum: ["employee", "admin"],
            default: "employee"
        },
        leaveBalance: {
            type: Number,
            default: 20,
            min: 0
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);