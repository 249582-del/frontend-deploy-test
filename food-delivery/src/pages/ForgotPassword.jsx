import { Link } from "react-router-dom";

function ForgotPassword() {
  function handleSubmit(e) {
    e.preventDefault();

    alert("Password reset link has been sent to your email!");
  }

  return (
    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-logo">
          🔐
        </div>

        <h1>Forgot Password?</h1>

        <p className="auth-subtitle">
          Enter your email and we'll send you a
          password reset link.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <button
            type="submit"
            className="auth-btn"
          >
            Send Reset Link
          </button>

        </form>

        <p className="auth-bottom">
          Remember your password?{" "}
          <Link to="/login">
            Back to Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default ForgotPassword;