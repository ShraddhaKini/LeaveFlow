import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    CalendarDays,
    Mail,
    Lock,
    UserRound,
    ShieldCheck,
    Eye,
    EyeOff
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
    const [role, setRole] = useState("employee");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { login, logout } = useAuth();
    const navigate = useNavigate();

    const selectRole = (selectedRole) => {
        setRole(selectedRole);
        setError("");
        setEmail("");
        setPassword("");
        setShowPassword(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const user = await login(email, password);

            if (user.role !== role) {
                logout();

                setError(
                    `Please select the correct login role for your account.`
                );

                return;
            }

            navigate(
                user.role === "admin"
                    ? "/admin"
                    : "/employee"
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to login. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="brand-icon">
                    <CalendarDays size={32} />
                </div>

                <h1>LeaveFlow</h1>

                <p className="subtitle">
                    Leave Management System
                </p>

                <h2>Welcome back</h2>

                <p className="muted">
                    Select your account type to continue
                </p>

                <div className="role-selector">
                    <button
                        type="button"
                        disabled={loading}
                        aria-pressed={role === "employee"}
                        className={`role-option ${
                            role === "employee"
                                ? "active"
                                : ""
                        }`}
                        onClick={() => selectRole("employee")}
                    >
                        <UserRound size={25} />
                        <span>Employee</span>
                    </button>

                    <button
                        type="button"
                        disabled={loading}
                        aria-pressed={role === "admin"}
                        className={`role-option ${
                            role === "admin"
                                ? "active"
                                : ""
                        }`}
                        onClick={() => selectRole("admin")}
                    >
                        <ShieldCheck size={25} />
                        <span>Admin</span>
                    </button>
                </div>

                <p className="role-description">
                    {role === "employee"
                        ? "Access your employee dashboard"
                        : "Access the administration portal"}
                </p>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <label htmlFor="email">
                        Email address
                    </label>

                    <div className="input-group">
                        <Mail size={18} />

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            required
                        />
                    </div>

                    <label htmlFor="password">
                        Password
                    </label>

                    <div className="input-group">
                        <Lock size={18} />

                        <input
                            id="password"
                            type={
                                showPassword
                                    ? "text"
                                    : "password"
                            }
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            aria-label={
                                showPassword
                                    ? "Hide password"
                                    : "Show password"
                            }
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                        >
                            {showPassword
                                ? <EyeOff size={18} />
                                : <Eye size={18} />}
                        </button>
                    </div>

                    <button
                        className="primary-button"
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Signing in..."
                            : role === "employee"
                                ? "Sign In as Employee"
                                : "Sign In as Admin"}
                    </button>
                </form>

                {role === "employee" ? (
                    <p className="auth-footer">
                        New employee?{" "}
                        <Link to="/register">
                            Create an account
                        </Link>
                    </p>
                ) : (
                    <p className="admin-notice">
                        <ShieldCheck size={16} />
                        Authorized administrators only
                    </p>
                )}

                <p className="small-text">
                    Secure access · LeaveFlow
                </p>
            </div>
        </div>
    );
}

export default Login;