import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        try {
            await API.post("/auth/login", { username, password });
            localStorage.setItem("isAdmin", "true");
            navigate("/dashboard");
        } catch {
            alert("Invalid username or password");
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-header">
                    <h1>SuperParent</h1>
                  
                    <p>Sign in to continue</p>
                </div>

                <input
                    type="text"
                    placeholder="Username"
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={login}>Login</button>

                <p className="login-footer">
                    SuperParent Admin Dashboard © 2026
                </p>
            </div>
        </div>
    );
}

export default Login;