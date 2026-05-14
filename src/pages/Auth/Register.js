import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Phone,
  ArrowRight,
  Building2,
  ChevronLeft,
  Briefcase,
  Shield,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import "./Auth.css";

const roles = [
  {
    id: "user",
    label: "Regular User",
    icon: "👤",
    desc: "Book services, hotels, food & more",
    color: "#60A5FA",
    bg: "#e8f0fe",
  },
  {
    id: "provider",
    label: "Service Provider",
    icon: "🔧",
    desc: "List your services & grow your business",
    color: "#22C55E",
    bg: "#e6f4ea",
  },
];

const serviceCategories = [
  "Electrician",
  "Plumber",
  "AC Repair",
  "House Cleaning",
  "Movers",
  "Carpenter",
  "Painter",
  "Driver",
  "Cook",
  "Other",
];

export default function Register() {
  const [step, setStep] = useState(1); // 1: role, 2: details
  const [selectedRole, setSelectedRole] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    serviceCategory: "",
    businessName: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
    setError("");
  };

  const goToStep2 = () => {
    if (!selectedRole) {
      setError("Please select your account type");
      return;
    }
    setError("");
    setStep(2);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    const registrationData = {
      ...form,
      role: selectedRole,
    };
    const result = register(registrationData);
    setLoading(false);
    if (result.success) {
      navigate("/");
    } else {
      setError(result.error);
    }
  };

  const selectedRoleData = roles.find((r) => r.id === selectedRole);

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
              Join
              <br />
              <span>CityHub Lahore</span>
            </h1>
            <p>
              Create your account and start exploring everything Lahore has to
              offer.
            </p>
          </div>

          {/* Role preview */}
          {selectedRoleData && (
            <div
              className="role-preview"
              style={{ borderColor: selectedRoleData.color }}
            >
              <div className="role-preview-icon">{selectedRoleData.icon}</div>
              <div>
                <div
                  className="role-preview-label"
                  style={{ color: selectedRoleData.color }}
                >
                  Signing up as
                </div>
                <div className="role-preview-name">
                  {selectedRoleData.label}
                </div>
                <div className="role-preview-desc">{selectedRoleData.desc}</div>
              </div>
            </div>
          )}

          <div className="auth-features">
            {[
              { icon: "✅", text: "Free to join" },
              { icon: "🔒", text: "Secure & private" },
              { icon: "📍", text: "Lahore-focused" },
              { icon: "⚡", text: "Instant access" },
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
        </div>
      </div>

      {/* Right panel */}
      <div className={`auth-right ${visible ? "auth-right-visible" : ""}`}>
        <div className="auth-form-container">
          {/* Step indicator */}
          <div className="step-indicator">
            <div className={`step-dot ${step >= 1 ? "active" : ""}`}>1</div>
            <div className={`step-line ${step >= 2 ? "active" : ""}`} />
            <div className={`step-dot ${step >= 2 ? "active" : ""}`}>2</div>
          </div>

          {/* Step 1: Role Selection */}
          {step === 1 && (
            <div className="auth-step step-slide-in">
              <div className="auth-form-header">
                <h2>Choose Account Type</h2>
                <p>Select how you want to use CityHub</p>
              </div>

              <div className="role-cards">
                {roles.map((role) => (
                  <div
                    key={role.id}
                    className={`role-card ${selectedRole === role.id ? "selected" : ""}`}
                    style={
                      selectedRole === role.id
                        ? {
                            borderColor: role.color,
                            background: role.bg,
                          }
                        : {}
                    }
                    onClick={() => handleRoleSelect(role.id)}
                  >
                    <div className="role-card-icon">{role.icon}</div>
                    <div className="role-card-info">
                      <div
                        className="role-card-label"
                        style={
                          selectedRole === role.id ? { color: role.color } : {}
                        }
                      >
                        {role.label}
                      </div>
                      <div className="role-card-desc">{role.desc}</div>
                    </div>
                    <div
                      className={`role-radio ${selectedRole === role.id ? "checked" : ""}`}
                      style={
                        selectedRole === role.id
                          ? { borderColor: role.color, background: role.color }
                          : {}
                      }
                    >
                      {selectedRole === role.id && (
                        <div className="radio-inner" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {error && (
                <div className="auth-error">
                  <span>⚠️</span> {error}
                </div>
              )}

              <button className="auth-submit-btn" onClick={goToStep2}>
                Continue <ArrowRight size={18} />
              </button>

              <div className="auth-switch">
                Already have an account?{" "}
                <Link to="/login" className="auth-link">
                  Sign In
                </Link>
              </div>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <div className="auth-step step-slide-in">
              <div className="auth-form-header">
                <button className="back-step-btn" onClick={() => setStep(1)}>
                  <ChevronLeft size={18} /> Back
                </button>
                <h2>Create Account</h2>
                <p>
                  <span
                    className="role-badge"
                    style={{
                      background: selectedRoleData?.bg,
                      color: selectedRoleData?.color,
                    }}
                  >
                    {selectedRoleData?.icon} {selectedRoleData?.label}
                  </span>
                </p>
              </div>

              <form className="auth-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="register-name">Full Name</label>
                    <div className="input-wrap">
                      <span className="input-icon">
                        <User size={18} />
                      </span>
                      <input
                        id="register-name"
                        type="text"
                        name="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="register-phone">Phone Number</label>
                    <div className="input-wrap">
                      <span className="input-icon">
                        <Phone size={18} />
                      </span>
                      <input
                        id="register-phone"
                        type="tel"
                        name="phone"
                        placeholder="+92 300 0000000"
                        value={form.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="register-email">Email Address</label>
                  <div className="input-wrap">
                    <span className="input-icon">
                      <Mail size={18} />
                    </span>
                    <input
                      id="register-email"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                {/* Provider-specific fields */}
                {selectedRole === "provider" && (
                  <>
                    <div className="form-group">
                      <label htmlFor="register-businessName">
                        Business Name
                      </label>
                      <div className="input-wrap">
                        <span className="input-icon">
                          <Briefcase size={18} />
                        </span>
                        <input
                          id="register-businessName"
                          type="text"
                          name="businessName"
                          placeholder="Your business name"
                          value={form.businessName}
                          onChange={handleChange}
                          autoComplete="organization"
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="register-serviceCategory">
                        Service Category
                      </label>
                      <div className="input-wrap">
                        <span className="input-icon">
                          <Shield size={18} />
                        </span>
                        <select
                          id="register-serviceCategory"
                          name="serviceCategory"
                          value={form.serviceCategory}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select category</option>
                          {serviceCategories.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </>
                )}

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="register-password">Password</label>
                    <div className="input-wrap">
                      <span className="input-icon">
                        <Lock size={18} />
                      </span>
                      <input
                        id="register-password"
                        type={showPass ? "text" : "password"}
                        name="password"
                        placeholder="Min 6 characters"
                        value={form.password}
                        onChange={handleChange}
                        required
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        className="toggle-pass"
                        onClick={() => setShowPass(!showPass)}
                      >
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="register-confirmPassword">
                      Confirm Password
                    </label>
                    <div className="input-wrap">
                      <span className="input-icon">
                        <Lock size={18} />
                      </span>
                      <input
                        id="register-confirmPassword"
                        type={showConfirm ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="Repeat password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        className="toggle-pass"
                        onClick={() => setShowConfirm(!showConfirm)}
                      >
                        {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Password strength */}
                {form.password && (
                  <div className="password-strength">
                    <div className="strength-bars">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="strength-bar"
                          style={{
                            background:
                              form.password.length >= i * 3
                                ? i <= 1
                                  ? "#EF4444"
                                  : i <= 2
                                    ? "#FBBF24"
                                    : i <= 3
                                      ? "#60A5FA"
                                      : "#22C55E"
                                : "#e8ecf0",
                          }}
                        />
                      ))}
                    </div>
                    <span className="strength-label">
                      {form.password.length < 4
                        ? "Weak"
                        : form.password.length < 7
                          ? "Fair"
                          : form.password.length < 10
                            ? "Good"
                            : "Strong"}
                    </span>
                  </div>
                )}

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
                      Create Account <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              <div className="auth-switch">
                Already have an account?{" "}
                <Link to="/login" className="auth-link">
                  Sign In
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
