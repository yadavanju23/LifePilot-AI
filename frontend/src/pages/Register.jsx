import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/authService";
import "./Auth.css";

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        full_name: "",
        email: "",
        password: "",
        confirm_password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.password !== form.confirm_password) {
            setError("Passwords do not match");
            return;
        }

        try {
            setLoading(true);

            const response = await registerUser({
                full_name: form.full_name,
                email: form.email,
                password: form.password,
            });

            localStorage.setItem(
                "token",
                response.data.access_token
            );

            alert("Registration Successful!");

            navigate("/dashboard");

        } catch (error) {
            setError(
                error.response?.data?.detail ||
                "Registration Failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <form
                onSubmit={handleSubmit}
                className="auth-form"
            >

                <div className="auth-header">
                    <h1>LifePilot AI</h1>
                    <p>Create your account</p>
                </div>

                {error && <div className="auth-error">{error}</div>}

                <input
                    type="text"
                    name="full_name"
                    placeholder="Full Name"
                    onChange={handleChange}
                    value={form.full_name}
                    required
                    className="auth-input"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    value={form.email}
                    required
                    className="auth-input"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    value={form.password}
                    required
                    className="auth-input"
                />

                <input
                    type="password"
                    name="confirm_password"
                    placeholder="Confirm Password"
                    onChange={handleChange}
                    value={form.confirm_password}
                    required
                    className="auth-input"
                />

                <button
                    type="submit"
                    className="auth-button"
                    disabled={loading}
                >
                    {loading ? "Creating account..." : "Create Account"}
                </button>

                <p className="auth-link">
                    Already have an account?
                    <Link to="/"> Login</Link>
                </p>

            </form>
        </div>
    );
}