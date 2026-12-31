import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
    CalendarDays,
    LayoutDashboard,
    ClipboardList,
    Users,
    History,
    LogOut,
    Clock,
    CheckCircle,
    XCircle,
    ShieldCheck,
    RefreshCw,
    Search
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import API from "../services/api";

function AdminDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [activePage, setActivePage] = useState("dashboard");
    const [stats, setStats] = useState(null);
    const [leaves, setLeaves] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [selectedLeave, setSelectedLeave] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState("");
    const [remark, setRemark] = useState("");
    const [processing, setProcessing] = useState(false);

    const handleLogout = useCallback(() => {
        logout();
        navigate("/login");
    }, [logout, navigate]);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const [
                statsResponse,
                leavesResponse,
                employeesResponse
            ] = await Promise.all([
                API.get("/admin/dashboard"),
                API.get("/leaves/all"),
                API.get("/admin/employees")
            ]);

            setStats(statsResponse.data);
            setLeaves(leavesResponse.data);
            setEmployees(employeesResponse.data);
        } catch (err) {
            if (err.response?.status === 401) {
                handleLogout();
                return;
            }

            setError(
                err.response?.data?.message ||
                "Unable to load admin dashboard"
            );
        } finally {
            setLoading(false);
        }
    }, [handleLogout]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const changePage = (page) => {
        setActivePage(page);
        setFilter("All");
        setSearch("");
        setError("");
        setSuccess("");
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

    const openDecision = (leave, status) => {
        setSelectedLeave(leave);
        setSelectedStatus(status);
        setRemark("");
        setError("");
        setSuccess("");
    };

    const closeDecision = () => {
        if (processing) return;

        setSelectedLeave(null);
        setSelectedStatus("");
        setRemark("");
    };

    const handleDecision = async (e) => {
        e.preventDefault();

        if (!selectedLeave) return;

        setProcessing(true);
        setError("");
        setSuccess("");

        try {
            await API.put(
                `/leaves/${selectedLeave._id}/status`,
                {
                    status: selectedStatus,
                    adminRemark: remark
                }
            );

            setSuccess(
                `Leave ${selectedStatus.toLowerCase()} successfully!`
            );

            setSelectedLeave(null);
            setSelectedStatus("");
            setRemark("");

            await fetchData();
        } catch (err) {
            if (err.response?.status === 401) {
                handleLogout();
                return;
            }

            setError(
                err.response?.data?.message ||
                "Unable to update leave status"
            );
        } finally {
            setProcessing(false);
        }
    };

    const filteredLeaves = leaves.filter((leave) => {
        const matchesStatus =
            filter === "All" ||
            leave.status === filter;

        const searchText = search.toLowerCase();

        const matchesSearch =
            (leave.employee?.name || "")
                .toLowerCase()
                .includes(searchText) ||
            (leave.employee?.email || "")
                .toLowerCase()
                .includes(searchText) ||
            leave.leaveType
                .toLowerCase()
                .includes(searchText);

        const matchesPage =
            activePage !== "history" ||
            leave.status !== "Pending";

        return (
            matchesStatus &&
            matchesSearch &&
            matchesPage
        );
    });

    const filteredEmployees = employees.filter(
        (employee) =>
            employee.name
                .toLowerCase()
                .includes(search.toLowerCase()) ||
            employee.email
                .toLowerCase()
                .includes(search.toLowerCase())
    );

    const menuItems = [
        {
            id: "dashboard",
            label: "Dashboard",
            icon: LayoutDashboard
        },
        {
            id: "requests",
            label: "Leave Requests",
            icon: ClipboardList
        },
        {
            id: "employees",
            label: "Employees",
            icon: Users
        },
        {
            id: "history",
            label: "Leave History",
            icon: History
        }
    ];

    const statItems = [
        {
            label: "Total Employees",
            value: stats?.totalEmployees ?? "-",
            icon: Users,
            color: "blue"
        },
        {
            label: "Total Requests",
            value: stats?.totalLeaves ?? "-",
            icon: ClipboardList,
            color: "blue"
        },
        {
            label: "Pending Requests",
            value: stats?.pendingLeaves ?? "-",
            icon: Clock,
            color: "orange"
        },
        {
            label: "Approved Leaves",
            value: stats?.approvedLeaves ?? "-",
            icon: CheckCircle,
            color: "green"
        },
        {
            label: "Rejected Leaves",
            value: stats?.rejectedLeaves ?? "-",
            icon: XCircle,
            color: "red"
        }
    ];

    const renderLeaveTable = (data) => (
        <div className="table-wrapper">
            <table className="data-table admin-table">
                <thead>
                    <tr>
                        <th>Employee</th>
                        <th>Leave Type</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Days</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Admin Remark</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td
                                colSpan="9"
                                className="empty-state"
                            >
                                No leave requests found
                            </td>
                        </tr>
                    ) : (
                        data.map((leave) => (
                            <tr key={leave._id}>
                                <td>
                                    <div className="employee-info">
                                        <strong>
                                            {leave.employee?.name ||
                                                "Unknown Employee"}
                                        </strong>

                                        <small>
                                            {leave.employee?.email || "-"}
                                        </small>
                                    </div>
                                </td>

                                <td>{leave.leaveType}</td>

                                <td>
                                    {formatDate(leave.startDate)}
                                </td>

                                <td>
                                    {formatDate(leave.endDate)}
                                </td>

                                <td>{leave.totalDays}</td>

                                <td>{leave.reason}</td>

                                <td>
                                    <span
                                        className={`status-badge ${leave.status.toLowerCase()}`}
                                    >
                                        {leave.status}
                                    </span>
                                </td>

                                <td>
                                    {leave.adminRemark || "-"}
                                </td>

                                <td>
                                    {leave.status === "Pending" ? (
                                        <div className="action-buttons">
                                            <button
                                                className="approve-button"
                                                onClick={() =>
                                                    openDecision(
                                                        leave,
                                                        "Approved"
                                                    )
                                                }
                                            >
                                                Approve
                                            </button>

                                            <button
                                                className="reject-button"
                                                onClick={() =>
                                                    openDecision(
                                                        leave,
                                                        "Rejected"
                                                    )
                                                }
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    ) : (
                                        <span className="processed-text">
                                            Processed
                                        </span>
                                    )}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );

    return (
        <div className="dashboard-layout">

            <aside className="sidebar">

                <div className="sidebar-brand">
                    <CalendarDays size={30} />

                    <div>
                        <h2>LeaveFlow</h2>
                        <span>Admin Portal</span>
                    </div>
                </div>

                <div className="sidebar-profile">
                    <div className="profile-avatar">
                        <ShieldCheck size={24} />
                    </div>

                    <div>
                        <strong>{user.name}</strong>
                        <small>Administrator</small>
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
                                onClick={() =>
                                    changePage(item.id)
                                }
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
                                (item) =>
                                    item.id === activePage
                            )?.label}
                        </h1>

                        <p>
                            Manage employees and leave requests
                        </p>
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

                {error && !selectedLeave && (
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
                        Loading admin dashboard...
                    </div>
                ) : (
                    <>

                        {activePage === "dashboard" && (
                            <>
                                <div className="welcome-banner">
                                    <h2>Welcome, {user.name}!</h2>

                                    <p>
                                        Monitor employee leaves,
                                        review applications and
                                        manage approvals.
                                    </p>

                                    <button
                                        onClick={() =>
                                            changePage("requests")
                                        }
                                    >
                                        <ClipboardList size={18} />
                                        Manage Leave Requests
                                    </button>
                                </div>

                                <div className="stats-grid admin-stats">
                                    {statItems.map((item) => {
                                        const Icon = item.icon;

                                        return (
                                            <div
                                                className="stat-card"
                                                key={item.label}
                                            >
                                                <div
                                                    className={`stat-icon ${item.color}`}
                                                >
                                                    <Icon size={24} />
                                                </div>

                                                <p>{item.label}</p>

                                                <h2>{item.value}</h2>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="content-card">
                                    <div className="section-header">
                                        <h2>
                                            Pending Leave Requests
                                        </h2>

                                        <button
                                            className="text-button"
                                            onClick={() =>
                                                changePage("requests")
                                            }
                                        >
                                            View All
                                        </button>
                                    </div>

                                    {renderLeaveTable(
                                        leaves
                                            .filter(
                                                (leave) =>
                                                    leave.status ===
                                                    "Pending"
                                            )
                                            .slice(0, 5)
                                    )}
                                </div>
                            </>
                        )}

                        {(activePage === "requests" ||
                            activePage === "history") && (
                            <div className="content-card">

                                <h2>
                                    {activePage === "requests"
                                        ? "All Leave Requests"
                                        : "Processed Leave History"}
                                </h2>

                                <p className="section-description">
                                    Review employee leave applications
                                    and their current status.
                                </p>

                                <div className="filter-bar">

                                    <div className="search-box">
                                        <Search size={18} />

                                        <input
                                            type="text"
                                            placeholder="Search employee or leave type"
                                            value={search}
                                            onChange={(e) =>
                                                setSearch(
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>

                                    <select
                                        value={filter}
                                        onChange={(e) =>
                                            setFilter(
                                                e.target.value
                                            )
                                        }
                                    >
                                        <option value="All">
                                            All Statuses
                                        </option>

                                        {activePage === "requests" && (
                                            <option value="Pending">
                                                Pending
                                            </option>
                                        )}

                                        <option value="Approved">
                                            Approved
                                        </option>

                                        <option value="Rejected">
                                            Rejected
                                        </option>
                                    </select>

                                </div>

                                {renderLeaveTable(filteredLeaves)}

                            </div>
                        )}

                        {activePage === "employees" && (
                            <div className="content-card">

                                <h2>Employee Directory</h2>

                                <p className="section-description">
                                    View registered employees and
                                    their available leave balances.
                                </p>

                                <div className="filter-bar">
                                    <div className="search-box">
                                        <Search size={18} />

                                        <input
                                            type="text"
                                            placeholder="Search employees"
                                            value={search}
                                            onChange={(e) =>
                                                setSearch(
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>
                                </div>

                                <div className="table-wrapper">
                                    <table className="data-table employee-table">

                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Role</th>
                                                <th>Leave Balance</th>
                                                <th>Registered On</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {filteredEmployees.length === 0 ? (
                                                <tr>
                                                    <td
                                                        colSpan="5"
                                                        className="empty-state"
                                                    >
                                                        No employees found
                                                    </td>
                                                </tr>
                                            ) : (
                                                filteredEmployees.map(
                                                    (employee) => (
                                                        <tr
                                                            key={employee._id}
                                                        >
                                                            <td>
                                                                {employee.name}
                                                            </td>

                                                            <td>
                                                                {employee.email}
                                                            </td>

                                                            <td>Employee</td>

                                                            <td>
                                                                <strong>
                                                                    {employee.leaveBalance} days
                                                                </strong>
                                                            </td>

                                                            <td>
                                                                {formatDate(
                                                                    employee.createdAt
                                                                )}
                                                            </td>
                                                        </tr>
                                                    )
                                                )
                                            )}
                                        </tbody>

                                    </table>
                                </div>

                            </div>
                        )}

                    </>
                )}

            </main>

            {selectedLeave && (
                <div className="modal-overlay">

                    <div
                        className="decision-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="decision-title"
                    >

                        <h2 id="decision-title">
                            {selectedStatus === "Approved"
                                ? "Approve Leave"
                                : "Reject Leave"}
                        </h2>

                        <p className="section-description">
                            Review this leave request before
                            confirming your decision.
                        </p>

                        <div className="decision-details">

                            <p>
                                <strong>Employee:</strong>{" "}
                                {selectedLeave.employee?.name}
                            </p>

                            <p>
                                <strong>Leave Type:</strong>{" "}
                                {selectedLeave.leaveType}
                            </p>

                            <p>
                                <strong>Total Days:</strong>{" "}
                                {selectedLeave.totalDays}
                            </p>

                            <p>
                                <strong>Reason:</strong>{" "}
                                {selectedLeave.reason}
                            </p>

                        </div>

                        {error && (
                            <div className="error-message">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleDecision}>

                            <label>Admin Remark</label>

                            <textarea
                                rows="4"
                                placeholder="Enter your remarks"
                                value={remark}
                                onChange={(e) =>
                                    setRemark(e.target.value)
                                }
                                required={
                                    selectedStatus === "Rejected"
                                }
                            />

                            <div className="modal-actions">

                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={closeDecision}
                                    disabled={processing}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className={
                                        selectedStatus === "Approved"
                                            ? "approve-button"
                                            : "reject-button"
                                    }
                                    disabled={processing}
                                >
                                    {processing
                                        ? "Processing..."
                                        : selectedStatus === "Approved"
                                            ? "Confirm Approval"
                                            : "Confirm Rejection"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>
            )}

        </div>
    );
}

export default AdminDashboard;