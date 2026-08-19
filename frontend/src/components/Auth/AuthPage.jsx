import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { Eye, EyeOff, Lock, User, Mail, Sparkles, Moon, Sun } from "lucide-react";

export function AuthPage() {
  const { login, register } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [tab, setTab] = useState("login"); // 'login' or 'register'
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Form State
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");

  const [regName, setRegName] = useState("");
  const [regUser, setRegUser] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login({ usernameOrEmail: loginUser, password: loginPass });
    } catch (err) {
      setError(err.message || "Login failed. Please check credentials.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register({
        username: regUser,
        name: regName,
        email: regEmail,
        password: regPass
      });
    } catch (err) {
      setError(err.message || "Registration failed. Try a different username.");
    } finally {
      setLoading(false);
    }
  }

  function handleDemoUser(username, password) {
    setLoginUser(username);
    setLoginPass(password);
    setTab("login");
    setError("");
  }

  return (
    <div className="auth-page-container">
      {/* Top Right Theme Toggle Button for Login/Signup Page */}
      <button
        type="button"
        className="auth-theme-toggle-btn"
        onClick={toggleTheme}
        aria-label="Toggle Appearance Mode"
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
      </button>

      <div className="auth-page-card">
        {/* Left Side Visual Banner with Phone Mockup */}
        <div className="auth-visual-side">
          <div className="auth-phone-mockup">
            <div className="auth-phone-notch"></div>
            <div className="auth-phone-screen">
              <div className="phone-screen-header">
                <span className="phone-brand">Sastagram</span>
                <Sparkles size={16} color="#FD1D1D" />
              </div>
              <div className="phone-post-preview">
                <img src="https://picsum.photos/id/1015/400/300" alt="Preview" />
                <div className="phone-post-caption">
                  <strong>@alexjohn</strong> Golden hour in the valley ⛰️
                </div>
              </div>
              <div className="phone-post-preview">
                <img src="https://picsum.photos/id/1050/400/300" alt="Preview" />
                <div className="phone-post-caption">
                  <strong>@sarah.codes</strong> Coffee & code ☕
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Form Panel */}
        <div className="auth-form-side">
          <div className="auth-header">
            <div className="auth-brand-logo">
              <svg viewBox="0 0 24 24" fill="none" width="36" height="36">
                <defs>
                  <linearGradient id="igAuthLogoG" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#833AB4" />
                    <stop offset="50%" stopColor="#FD1D1D" />
                    <stop offset="100%" stopColor="#FCB045" />
                  </linearGradient>
                </defs>
                <rect x="2" y="2" width="20" height="20" rx="6" stroke="url(#igAuthLogoG)" strokeWidth="2.2" />
                <circle cx="12" cy="12" r="4.5" stroke="url(#igAuthLogoG)" strokeWidth="2.2" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="url(#igAuthLogoG)" />
              </svg>
              <h1 className="auth-cursive-title">Sastagram</h1>
            </div>
            <p className="auth-subtitle">Sign in to see photos and videos from your friends.</p>
          </div>

          {/* Auth Tabs */}
          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab ${tab === "login" ? "is-active" : ""}`}
              onClick={() => {
                setTab("login");
                setError("");
              }}
            >
              Log In
            </button>
            <button
              type="button"
              className={`auth-tab ${tab === "register" ? "is-active" : ""}`}
              onClick={() => {
                setTab("register");
                setError("");
              }}
            >
              Sign Up
            </button>
          </div>

          {/* Error Alert */}
          {error && <div className="auth-error-alert">{error}</div>}

          {/* Login Form */}
          {tab === "login" && (
            <form onSubmit={handleLogin} className="auth-form">
              <div className="form-group">
                <label>Username or Email</label>
                <div className="input-icon-wrap">
                  <User size={18} className="input-icon" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. abdullah or alexjohn"
                    value={loginUser}
                    onChange={(e) => setLoginUser(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-icon-wrap">
                  <Lock size={18} className="input-icon" />
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    placeholder="Enter your password"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                  />
                  <button
                    type="button"
                    className="pass-toggle-btn"
                    onClick={() => setShowPass(!showPass)}
                  >
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn btn--primary auth-submit-btn" disabled={loading}>
                {loading ? "Logging in..." : "Log In"}
              </button>

              <div className="demo-accounts-box">
                <span className="demo-label">Quick 1-Click Demo Accounts:</span>
                <div className="demo-btns">
                  <button
                    type="button"
                    className="btn btn--ghost demo-btn"
                    onClick={() => handleDemoUser("abdullah", "password123")}
                  >
                    Demo: Abdullah
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost demo-btn"
                    onClick={() => handleDemoUser("alexjohn", "password123")}
                  >
                    Demo: Alex
                  </button>
                </div>
              </div>

              <p className="auth-switch-text">
                Don't have an account?{" "}
                <button
                  type="button"
                  className="auth-switch-link"
                  onClick={() => {
                    setTab("register");
                    setError("");
                  }}
                >
                  Sign up
                </button>
              </p>
            </form>
          )}

          {/* Register Form */}
          {tab === "register" && (
            <form onSubmit={handleRegister} className="auth-form">
              <div className="form-group">
                <label>Full Name</label>
                <div className="input-icon-wrap">
                  <User size={18} className="input-icon" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Abdullah Khan"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Username</label>
                <div className="input-icon-wrap">
                  <User size={18} className="input-icon" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. abdullah.dev"
                    value={regUser}
                    onChange={(e) => setRegUser(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <div className="input-icon-wrap">
                  <Mail size={18} className="input-icon" />
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-icon-wrap">
                  <Lock size={18} className="input-icon" />
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    placeholder="Create password"
                    value={regPass}
                    onChange={(e) => setRegPass(e.target.value)}
                  />
                  <button
                    type="button"
                    className="pass-toggle-btn"
                    onClick={() => setShowPass(!showPass)}
                  >
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn btn--primary auth-submit-btn" disabled={loading}>
                {loading ? "Creating Account..." : "Create Account"}
              </button>

              <p className="auth-switch-text">
                Have an account?{" "}
                <button
                  type="button"
                  className="auth-switch-link"
                  onClick={() => {
                    setTab("login");
                    setError("");
                  }}
                >
                  Log in
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
