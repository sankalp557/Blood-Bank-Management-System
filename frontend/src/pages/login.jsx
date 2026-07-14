import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "./Login.css";

function Login() {

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async() => {
        try {
            if (!email || !password) {
                alert("Email and password are required");
                return;
            }

            const res = await axios.post(
                "http://localhost:5000/login",
                {
                    email,
                    password
                }
            );
            console.log("LOGIN RESPONSE:", res.data);
            console.log("TOKEN:", res.data.token);

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", res.data.role);
            localStorage.setItem("name", res.data.name);
            localStorage.setItem("id", res.data.id);

            alert(res.data.message);

            const roleRoutes = {
                donor: "/donor",
                seeker: "/seeker",
                admin: "/admin"
            };

            if (roleRoutes[res.data.role]) {
                navigate(roleRoutes[res.data.role]);
            }
        } catch (error) {
            alert("Login failed: " + (error.response?.data?.message || error.message));
            console.error("LOGIN ERROR:", error);
        }
    };

    return (
   
    <div className="login-container">

        <div className="card login-card p-4">

            <div className="login-icon">
    🩸
</div>

<h2 className="text-center mb-4">
    Login
</h2>
            <input
                className="form-control mb-3"
                type="email"
                placeholder="Email"
                onChange={(e)=>setEmail(e.target.value)}
            />

            <input
                className="form-control mb-3"
                type="password"
                placeholder="Password"
                onChange={(e)=>setPassword(e.target.value)}
            />

            <button
              
    className="btn btn-danger"
                onClick={handleLogin}
            >
                Login
            </button>

        </div>

    </div>
    );
}

export default Login;