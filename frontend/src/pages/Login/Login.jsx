import { useRef, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const emailRef = useRef();
  const passwordRef = useRef();
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);
      const result = await login(
        emailRef.current.value,
        passwordRef.current.value,
      );
      navigate("/");
      console.log("Login successful:", result.user);
    } catch (err) {
      console.error("Error logging in:", err);
      setError(err.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page-card">
      <div className="login-page-card-body">
        <h1 className="login-page-card-title">Welcome back.</h1>
        <p className="auth-subtitle">
          A little progress starts with showing up.
        </p>

        {error && <div className="login-page-alert">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="login-page-form-group">
            <label htmlFor="login-email">Email</label>
            <input
              type="email"
              id="login-email"
              ref={emailRef}
              autoComplete="email"
              required
              className="login-page-form-control"
            />
          </div>
          <div className="login-page-form-group">
            <label htmlFor="login-password">Password</label>
            <input
              type="password"
              id="login-password"
              ref={passwordRef}
              autoComplete="current-password"
              required
              className="login-page-form-control"
            />
          </div>
          <button
            disabled={loading}
            className="login-page-button"
            type="submit"
          >
            Log In
          </button>
        </form>
        <div className="login-page-link-container">
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>
      </div>
      <div className="login-page-link-container">
        Need an account? <Link to="/signup">Sign Up</Link>
      </div>
    </div>
  );
};

export default Login;
