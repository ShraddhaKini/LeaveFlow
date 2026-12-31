import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
    CalendarDays,
    LayoutDashboard,
    CalendarPlus,
    History,
    Wallet,
    LogOut,
    Clock,
    CheckCircle,
    XCircle,
    UserRound,
    RefreshCw
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import API from "../services/api";

function EmployeeDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [activePage, setActivePage] = useState("dashboard");
    const [leaves, setLeaves] = useState([]);
    const [balance, setBalance] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [form, setForm] = useState({
        leaveType: "Casual Leave",
        startDate: "",
        endDate: "",
        reason: ""
    });

    const handleLogout = useCallback(() => {
        logout();
        navigate("/login");
    }, [logout, navigate]);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const [leaveResponse, balanceResponse] =
                await Promise.all([
                    API.get("/leaves/my-leaves"),
                    API.get("/leaves/balance")
                ]);

            setLeaves(leaveResponse.data);
            setBalance(balanceResponse.data.leaveBalance);
        } catch (err) {
            if (err.response?.status === 401) {
                handleLogout();
                return;
            }

            setError("Unable to load dashboard data");
        } finally {
            setLoading(false);
        }
    }, [handleLogout]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const pending = leaves.filter(
        (leave) => leave.status === "Pending"
    ).length;

    const approved = leaves.filter(
        (leave) => leave.status === "Approved"
    ).length;

    const rejected = leaves.filter(
        (leave) => leave.status === "Rejected"
    ).length;

    const usedDays = leaves
        .filter((leave) => leave.status === "Approved")
        .reduce((total, leave) => total + leave.totalDays, 0);

    const totalAllowance =
        balance === null ? null : balance + usedDays;

    const totalDays =
        form.startDate &&
        form.endDate &&
        form.endDate >= form.startDate
            ? Math.floor(
                (new Date(form.endDate) -
                    new Date(form.startDate)) / 86400000
            ) + 1
            : 0;

    const changePage = (page) => {
        setActivePage(page);
        setError("");
        setSuccess("");
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (totalDays < 1) {
            setError("Please select valid leave dates");
            return;
        }

        if (balance !== null && totalDays > balance) {
            setError("Insufficient leave balance");
            return;
        }

        setSubmitting(true);

        try {
            await API.post("/leaves/apply", form);

            setSuccess("Leave applied successfully!");

            setForm({
                leaveType: "Casual Leave",
                startDate: "",
                endDate: "",
                reason: ""
            });

            await fetchData();
        } catch (err) {
            if (err.response?.status === 401) {
                handleLogout();
                return;
            }

            setError(
                err.response?.data?.message ||
                "Unable to apply for leave"
            );
        } finally {
            setSubmitting(false);
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
                timeZone: "UTC"
            }
        );
    };

    const renderTable = (data) => (
        <div className="table-wrapper">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Leave Type</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Days</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Admin Remark</th>
                    </tr>
                </thead>

                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan="7" className="empty-state">
                                No leave applications found
                            </td>
                        </tr>
                    ) : (
                        data.map((leave) => (
                            <tr key={leave._id}>
                                <td>{leave.leaveType}</td>
                                <td>{formatDate(leave.startDate)}</td>
                                <td>{formatDate(leave.endDate)}</td>
                                <td>{leave.totalDays}</td>
                                <td>{leave.reason}</td>
                                <td>
                                    <span
                                        className={`status-badge ${leave.status.toLowerCase()}`}
                                    >
                                        {leave.status}
                                    </span>
                                </td>
                                <td>{leave.adminRemark || "-"}</td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );

    const menuItems = [
        {
            id: "dashboard",
            label: "Dashboard",
            icon: LayoutDashboard
        },
        {
            id: "apply",
            label: "Apply Leave",
            icon: CalendarPlus
        },
        {
            id: "history",
            label: "Leave History",
            icon: History
        },
        {
            id: "balance",
            label: "Leave Balance",
            icon: Wallet
        }
    ];

    return (
        <div className="dashboard-layout">

            <aside className="sidebar">

                <div className="sidebar-brand">
                    <CalendarDays size={30} />
                    <div>
                        <h2>LeaveFlow</h2>
                        <span>Employee Portal</span>
                    </div>
                </div>

                <div className="sidebar-profile">
                    <div className="profile-avatar">
                        <UserRound size={24} />
                    </div>
                    <div>
                        <strong>{user.name}</strong>
                        <small>Employee</small>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.id}
                                className={`nav-button ${
                                    activePage === item.id
                                        ? "active"
                                        : ""
                                }`}
                                onClick={() => changePage(item.id)}
                            >
                                <Icon size={20} />
                                {item.label}
                            </button>
                        );
                    })}
                </nav>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    <LogOut size={20} />
                    Logout
                </button>

            </aside>

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h1>
                            {menuItems.find(
                                (item) => item.id === activePage
                            )?.label}
                        </h1>
                        <p>Manage your leave applications</p>
                    </div>

                    <button
                        className="refresh-button"
                        onClick={fetchData}
                        disabled={loading}
                    >
                        <RefreshCw size={18} />
                        Refresh
                    </button>
                </header>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="success-message">
                        {success}
                    </div>
                )}

                {loading ? (
                    <div className="content-card">
                        Loading dashboard...
                    </div>
                ) : (
                    <>

                        {activePage === "dashboard" && (
                            <>
                                <div className="welcome-banner">
                                    <h2>Welcome, {user.name}!</h2>
                                    <p>
                                        Track your leaves and manage
                                        your time off in one place.
                                    </p>

                                    <button
                                        onClick={() =>
                                            changePage("apply")
                                        }
                                    >
                                        <CalendarPlus size={18} />
                                        Apply for Leave
                                    </button>
                                </div>

                                <div className="stats-grid">

                                    <div className="stat-card">
                                        <div className="stat-icon blue">
                                            <Wallet size={24} />
                                        </div>
                                        <p>Available Balance</p>
                                        <h2>{balance ?? "-"}</h2>
                                        <small>Days remaining</small>
                                    </div>

                                    <div className="stat-card">
                                        <div className="stat-icon orange">
                                            <Clock size={24} />
                                        </div>
                                        <p>Pending Requests</p>
                                        <h2>{pending}</h2>
                                        <small>Awaiting approval</small>
                                    </div>

                                    <div className="stat-card">
                                        <div className="stat-icon green">
                                            <CheckCircle size={24} />
                                        </div>
                                        <p>Approved Leaves</p>
                                        <h2>{approved}</h2>
                                        <small>Approved requests</small>
                                    </div>

                                    <div className="stat-card">
                                        <div className="stat-icon red">
                                            <XCircle size={24} />
                                        </div>
                                        <p>Rejected Leaves</p>
                                        <h2>{rejected}</h2>
                                        <small>Rejected requests</small>
                                    </div>

                                </div>

                                <div className="content-card">
                                    <div className="section-header">
                                        <h2>Recent Leave Requests</h2>

                                        <button
                                            className="text-button"
                                            onClick={() =>
                                                changePage("history")
                                            }
                                        >
                                            View All
                                        </button>
                                    </div>

                                    {renderTable(leaves.slice(0, 5))}
                                </div>
                            </>
                        )}

                        {activePage === "apply" && (
                            <div className="content-card">
                                <h2>Apply for Leave</h2>

                                <p className="section-description">
                                    Complete the form below to
                                    submit a leave request.
                                </p>

                                <div className="balance-notice">
                                    Available leave balance:
                                    <strong> {balance ?? "-"} days</strong>
                                </div>

                                <form
                                    className="leave-form"
                                    onSubmit={handleSubmit}
                                >
                                    <label>Leave Type</label>

                                    <select
                                        name="leaveType"
                                        value={form.leaveType}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option>Casual Leave</option>
                                        <option>Sick Leave</option>
                                        <option>Annual Leave</option>
                                    </select>

                                    <div className="form-grid">
                                        <div>
                                            <label>Start Date</label>
                                            <input
                                                type="date"
                                                name="startDate"
                                                value={form.startDate}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label>End Date</label>
                                            <input
                                                type="date"
                                                name="endDate"
                                                min={form.startDate}
                                                value={form.endDate}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="days-notice">
                                        Total leave days:
                                        <strong> {totalDays}</strong>
                                    </div>

                                    <label>Reason for Leave</label>

                                    <textarea
                                        name="reason"
                                        rows="5"
                                        placeholder="Enter your reason for leave"
                                        value={form.reason}
                                        onChange={handleChange}
                                        required
                                    />

                                    <button
                                        className="primary-button"
                                        type="submit"
                                        disabled={submitting}
                                    >
                                        {submitting
                                            ? "Submitting..."
                                            : "Submit Leave Request"}
                                    </button>
                                </form>
                            </div>
                        )}

                        {activePage === "history" && (
                            <div className="content-card">
                                <h2>Leave History</h2>

                                <p className="section-description">
                                    View all your leave applications
                                    and their current status.
                                </p>

                                {renderTable(leaves)}
                            </div>
                        )}

                        {activePage === "balance" && (
                            <div className="content-card">
                                <h2>Leave Balance Overview</h2>

                                <p className="section-description">
                                    Track your available and used
                                    leave days.
                                </p>

                                <div className="balance-grid">

                                    <div className="balance-card">
                                        <p>Total Leave Allowance</p>
                                        <h2>{totalAllowance ?? "-"}</h2>
                                        <span>Days</span>
                                    </div>

                                    <div className="balance-card">
                                        <p>Used Leave</p>
                                        <h2>{usedDays}</h2>
                                        <span>Days</span>
                                    </div>

                                    <div className="balance-card">
                                        <p>Available Leave</p>
                                        <h2>{balance ?? "-"}</h2>
                                        <span>Days</span>
                                    </div>

                                </div>

                                <div className="leave-progress">
                                    <div
                                        className="leave-progress-fill"
                                        style={{
                                            width: `${
                                                totalAllowance > 0
                                                    ? (usedDays /
                                                        totalAllowance) * 100
                                                    : 0
                                            }%`
                                        }}
                                    />
                                </div>

                                <p className="section-description">
                                    {usedDays} days used out of{" "}
                                    {totalAllowance ?? "-"} days.
                                </p>
                            </div>
                        )}

                    </>
                )}

            </main>
        </div>
    );
}

export default EmployeeDashboard;