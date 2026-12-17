import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // =====================================================
  // LOGIN
  // =====================================================

  async function handleLogin(e) {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const data = await response.json();

      // Login failed
      if (!response.ok) {

        alert(data.message);

        return;
      }

      // Login successful
      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      alert("Login successful!");

    if (data.user.role === "admin") {
  navigate("/admin");
} else {
  navigate("/");
}

    } catch (error) {

      console.error(error);

      alert(
        "Unable to connect to server."
      );
    }
  }


  return (

    <div className="auth-page">

      <div className="auth-card">


        {/* LOGO */}

        <div className="auth-logo">
          🍔
        </div>


        {/* TITLE */}

        <h1>
          Welcome Back!
        </h1>


        <p className="auth-subtitle">
          Login to your Foodie account
        </p>


        {/* LOGIN FORM */}

        <form onSubmit={handleLogin}>


          {/* EMAIL */}

          <label>
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />


          {/* PASSWORD */}

          <label>
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />


          {/* FORGOT PASSWORD */}

          <div className="forgot-password">

            <Link to="/forgot-password">
              Forgot Password?
            </Link>

          </div>


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="auth-btn"
          >
            Login
          </button>


        </form>


        {/* REGISTER */}

        <p className="auth-bottom">

          Don't have an account?{" "}

          <Link to="/register">
            Register
          </Link>

        </p>


      </div>

    </div>

  );
}

export default Login;