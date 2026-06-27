import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await axios.post(
      "https://food-delivery-bcny.onrender.com/login",
      {
        email,
        password,
      }
    );

    localStorage.setItem(
      "user",
      JSON.stringify(res.data.user)
    );

    navigate("/home");
  };

  return (
    <div className="form-container">
      <h1>Login</h1>

      <input
        className="input"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="input"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="btn primary" onClick={login}>
        Login
      </button>

      <p style={{ marginTop: "15px" }}>
        New User? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;