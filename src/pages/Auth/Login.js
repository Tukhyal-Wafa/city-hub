import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, ArrowRight, Building2 } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import "./Auth.css";

const demoAccounts = [
  {
    role: "user",
    email: "user@cityhub.pk",
    password: "user123",
    label: "User",
    icon: "👤",
    color: "#60A5FA",
  },
  {
    role: "provider",
    email: "provider@cityhub.pk",
    password: "provider123",
    label: "Provider",
    icon: "🔧",
    color: "#22C55E",
  },
  {
    role: "admin",
    email: "admin@cityhub.pk",
    password: "admin123",
    label: "Admin",
    icon: "⚙️",
    color: "#A78BFA",
  },
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  // Force-seed demo accounts on mount so they always work
  useEffect(() => {
    const USERS_KEY = "cityhub_users";
    const defaultUsers = [
      {
        id: "u1",
        name: "Ali Raza",
        email: "user@cityhub.pk",
        password: "user123",
        phone: "+92 300 1234567",
        role: "user",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
        wallet: 25000,
        location: "Lahore, Pakistan",
        createdAt: "2024-01-01",
      },
      {
        id: "sp1",
        name: "Zeeshan Electrician",
        email: "provider@cityhub.pk",
        password: "provider123",
        phone: "+92 300 9876543",
        role: "provider",
        avatar:
          "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=100&q=80",
        wallet: 45000,
        location: "DHA Phase 5, Lahore",
        serviceCategory: "Electrician",
        businessName: "Zeeshan Electric Works",
        createdAt: "2024-01-01",
      },
      {
        id: "a1",
        name: "Admin CityHub",
        email: "admin@cityhub.pk",
        password: "admin123",
        phone: "+92 42 1234567",
        role: "admin",
        avatar:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80",
        wallet: 0,
        location: "Lahore, Pakistan",
        createdAt: "2024-01-01",
      },
    ];
    try {
      const stored = localStorage.getItem(USERS_KEY);
      const existing = stored ? JSON.parse(stored) : [];
      const existingIds = Array.isArray(existing)
        ? existing.map((u) => u.id)
        : [];
      const missing = defaultUsers.filter((d) => !existingIds.includes(d.id));
      if (missing.length > 0) {
        localStorage.setItem(
          USERS_KEY,
          JSON.stringify([
            ...missing,
            ...(Array.isArray(existing) ? existing : []),
          ]),
        );
      }
    } catch {
      localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const result = login(email, password);
    setLoading(false);
    if (result.success) {
      const role = result.user.role;
      if (role === "admin") navigate("/admin", { replace: true });
      else if (role === "provider") navigate("/provider", { replace: true });
      else navigate("/", { replace: true });
    } else {
      setError(result.error);
    }
  };

  const fillDemo = (acc) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setError("");
  };

  return (
    <div className="auth-page">
      {/* Left panel */}
      <div className={`auth-left ${visible ? "auth-left-visible" : ""}`}>
        <div className="auth-left-content">
          <div className="auth-logo">
            <div className="auth-logo-icon">
              <Building2 size={32} color="#fff" />
            </div>
            <div>
              <div className="auth-logo-title">CityHub</div>
              <div className="auth-logo-sub">Lahore</div>
            </div>
          </div>

          <div className="auth-left-hero">
            <h1>
              Welcome Back to
              <br />
              <span>CityHub Lahore</span>
            </h1>
            <p>
              Your all-in-one city platform for hotels, services, food, jobs and
              emergency help.
            </p>
          </div>

          <div className="auth-features">
            {[
              { icon: "🏨", text: "Book hotels & stays" },
              { icon: "🔧", text: "Hire trusted services" },
              { icon: "🍔", text: "Discover restaurants" },
              { icon: "💼", text: "Find local jobs" },
              { icon: "🚨", text: "24/7 emergency help" },
            ].map((f, i) => (
              <div
                key={i}
                className="auth-feature-item"
                style={{ animationDelay: `${i * 100 + 300}ms` }}
              >
                <span>{f.icon}</span>
                <span>{f.text}</span>
              </div>
            ))}
          </div>

          <div className="auth-left-city">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"
              alt="Lahore"
            />
            <div className="city-overlay" />
            <div className="city-label">
              <span>📍</span> Lahore, Pakistan
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className={`auth-right ${visible ? "auth-right-visible" : ""}`}>
        <div className="auth-form-container">
          <div className="auth-form-header">
            <h2>Sign In</h2>
            <p>Enter your credentials to access your account</p>
          </div>

          {/* Demo accounts */}
          <div className="demo-accounts">
            <div className="demo-label">Quick Demo Login:</div>
            <div className="demo-btns">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.role}
                  className="demo-btn"
                  style={{ borderColor: acc.color, color: acc.color }}
                  onClick={() => fillDemo(acc)}
                  type="button"
                >
                  <span>{acc.icon}</span>
                  <span>{acc.label}</span>
                </button>
              ))}
            </div>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <div className="input-wrap">
                <span className="input-icon">
                  <Mail size={18} />
                </span>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="username"
                  autoFocus
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <div className="input-wrap">
                <span className="input-icon">
                  <Lock size={18} />
                </span>
                <input
                  id="login-password"
                  name="password"
                  type={showPass ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="toggle-pass"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="auth-error">
                <span>⚠️</span> {error}
              </div>
            )}

            <button
              type="submit"
              className={`auth-submit-btn ${loading ? "loading" : ""}`}
              disabled={loading}
            >
              {loading ? (
                <div className="btn-spinner" />
              ) : (
                <>
                  Sign In <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <div className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register" className="auth-link">
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
