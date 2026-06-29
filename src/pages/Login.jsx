import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    navigate("/account", {
      state: {
        fullName: "User",
        email: email,
      },
    });
  };

  return (
    <div className="container">
      <h2>
        Signin to your
        <br />
        PopX account
      </h2>

      <p>
        Lorem ipsum dolor sit amet,
        consectetur adipiscing elit.
      </p>

      <div className="form">
        <div className="field">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          className="btn1"
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;