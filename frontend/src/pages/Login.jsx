import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/authService";

export default function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await loginUser(form);

            localStorage.setItem(
                "token",
                response.data.access_token
            );

            alert("Login Successful!");

            navigate("/dashboard");

        } catch (error) {
            alert(
                error.response?.data?.detail ||
                "Login Failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            background: "#f3f4f6"
        }}>

            <form
                onSubmit={handleSubmit}
                style={{
                    width: 380,
                    padding: 30,
                    background: "#fff",
                    borderRadius: 10,
                    boxShadow: "0 10px 30px rgba(0,0,0,.1)"
                }}
            >

                <h1>LifePilot AI</h1>

                <p>Login to continue</p>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    value={form.email}
                    required
                    style={{ width: "100%", padding: 12, marginTop: 15 }}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    value={form.password}
                    required
                    style={{ width: "100%", padding: 12, marginTop: 15 }}
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        marginTop: 20,
                        padding: 12,
                        cursor: "pointer"
                    }}
                >
                    {loading ? "Please wait..." : "Login"}
                </button>

                <p style={{ marginTop: 20 }}>
                    Don't have an account?
                    <Link to="/register"> Register</Link>
                </p>

            </form>

        </div>
    );
}