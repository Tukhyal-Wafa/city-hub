import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  Compass,
  Wrench,
  Package,
  User,
  Utensils,
  Briefcase,
  AlertTriangle,
  Building2,
  Landmark,
  Camera,
} from "lucide-react";
import { useLayoutShell } from "./LayoutContext";
import "./Sidebar.css";

const navItems = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/discover", icon: Landmark, label: "Discover Lahore" },
  { path: "/explore", icon: Compass, label: "Explore" },
  { path: "/services", icon: Wrench, label: "Services" },
  { path: "/stay", icon: Building2, label: "Stay & Travel" },
  { path: "/food", icon: Utensils, label: "Food" },
  { path: "/jobs", icon: Briefcase, label: "Jobs" },
  { path: "/photos", icon: Camera, label: "Photo Wall" },
  { path: "/bookings", icon: Package, label: "Bookings" },
  { path: "/emergency", icon: AlertTriangle, label: "Emergency" },
  { path: "/profile", icon: User, label: "Profile" },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const { sidebarCollapsed } = useLayoutShell();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <aside
      className={`sidebar ${mounted ? "sidebar-mounted" : ""} ${sidebarCollapsed ? "sidebar--collapsed" : ""}`}
      aria-label="Main navigation"
    >
      <div
        className="sidebar-logo"
        onClick={() => navigate("/")}
        onKeyDown={(e) => e.key === "Enter" && navigate("/")}
        role="button"
        tabIndex={0}
      >
        <div className="logo-icon" aria-hidden>
          <Building2 size={26} color="#fff" strokeWidth={2} />
        </div>
        <div className="logo-text">
          <span className="logo-title">CityHub</span>
          <span className="logo-sub">Lahore</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ path, icon: Icon, label }, i) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            aria-label={label}
            title={sidebarCollapsed ? label : undefined}
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            style={{ "--delay": `${i * 40}ms` }}
          >
            <div className="nav-icon-wrap">
              <Icon size={20} strokeWidth={2} />
            </div>
            <span className="nav-label">{label}</span>
            <div className="nav-active-bar" aria-hidden />
          </NavLink>
        ))}
      </nav>

      <div
        className="sidebar-cta"
        role="region"
        aria-labelledby="cta-list-business"
      >
        <div className="cta-shimmer" aria-hidden />
        <div className="cta-inner">
          <div className="cta-icon-wrap" aria-hidden>
            🏪
          </div>
          <div className="cta-body">
            <strong id="cta-list-business">List Your Business</strong>
            <p>Grow your business with CityHub</p>
          </div>
        </div>
        <button
          type="button"
          className="cta-btn"
          onClick={() => navigate("/register")}
        >
          Get Started
        </button>
      </div>
    </aside>
  );
}
