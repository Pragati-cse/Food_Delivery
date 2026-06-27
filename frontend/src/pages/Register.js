import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    await axios.post(
      "https://food-delivery-bcny.onrender.com/register",
      {
        name,
        email,
        password,
      }
    );

    alert("Registered Successfully");
  };

  return (
    <div className="form-container">
      <h1>Register</h1>

      <input
        className="input"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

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

      <button className="btn primary" onClick={register}>
        Register
      </button>

      <p style={{ marginTop: "15px" }}>
        Already Registered? <Link to="/">Login</Link>
      </p>
    </div>
  );
}

export default Register;