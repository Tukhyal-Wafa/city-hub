import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Search,
  Bell,
  ChevronDown,
  LogOut,
  User,
  Package,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useLayoutShell } from "./LayoutContext";
import "./Topbar.css";

export default function Topbar() {
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const { sidebarCollapsed, toggleSidebar } = useLayoutShell();
  const navigate = useNavigate();
  const dropRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/explore?q=${encodeURIComponent(query)}`);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const roleColors = { user: "#60A5FA", provider: "#22C55E", admin: "#A78BFA" };
  const roleColor = roleColors[currentUser?.role] || "#60A5FA";

  return (
    <header className="topbar">
      <button
        type="button"
        className="sidebar-toggle-btn icon-btn"
        onClick={toggleSidebar}
        aria-label={
          sidebarCollapsed ? "Expand navigation" : "Collapse navigation"
        }
        aria-expanded={!sidebarCollapsed}
        title={sidebarCollapsed ? "Show menu" : "Hide menu"}
      >
        {sidebarCollapsed ? (
          <PanelLeft size={20} aria-hidden />
        ) : (
          <PanelLeftClose size={20} aria-hidden />
        )}
      </button>

      <div className="topbar-location">
        <MapPin size={16} color="#60A5FA" aria-hidden />
        <span>Lahore, Pakistan</span>
        <ChevronDown size={14} color="#A0A0B0" aria-hidden />
      </div>

      <form className="topbar-search" onSubmit={handleSearch} role="search">
        <input
          type="search"
          name="q"
          placeholder="What do you need?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search CityHub"
        />
        <button type="submit" aria-label="Submit search">
          <Search size={18} color="#fff" aria-hidden />
        </button>
      </form>

      <div className="topbar-right">
        <button
          type="button"
          className="become-provider-btn"
          onClick={() => navigate("/register")}
        >
          Become a Provider
        </button>
        <button
          type="button"
          className="icon-btn notif-btn"
          aria-label="Notifications, 3 unread"
        >
          <Bell size={20} aria-hidden />
          <span className="notif-badge">3</span>
        </button>

        <div className="user-dropdown-wrap" ref={dropRef}>
          <div
            className="user-avatar"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            onKeyDown={(e) => e.key === "Enter" && setDropdownOpen((o) => !o)}
            role="button"
            tabIndex={0}
            aria-expanded={dropdownOpen}
            aria-haspopup="menu"
          >
            <img src={currentUser?.avatar} alt="" />
            <div className="user-info">
              <span className="user-name">{currentUser?.name}</span>
              <span
                className="user-role-badge"
                style={{ background: `${roleColor}20`, color: roleColor }}
              >
                {currentUser?.role}
              </span>
            </div>
            <ChevronDown
              size={14}
              className={`dropdown-arrow ${dropdownOpen ? "open" : ""}`}
              aria-hidden
            />
          </div>

          {dropdownOpen && (
            <div className="user-dropdown" role="menu">
              <div className="dropdown-header">
                <img src={currentUser?.avatar} alt="" />
                <div>
                  <div className="dropdown-name">{currentUser?.name}</div>
                  <div className="dropdown-email">{currentUser?.email}</div>
                  <span
                    className="dropdown-role"
                    style={{ background: `${roleColor}20`, color: roleColor }}
                  >
                    {currentUser?.role}
                  </span>
                </div>
              </div>
              <div className="dropdown-divider" />
              <button
                type="button"
                className="dropdown-item"
                role="menuitem"
                onClick={() => {
                  navigate("/profile");
                  setDropdownOpen(false);
                }}
              >
                <User size={16} /> My Profile
              </button>
              <button
                type="button"
                className="dropdown-item"
                role="menuitem"
                onClick={() => {
                  navigate("/bookings");
                  setDropdownOpen(false);
                }}
              >
                <Package size={16} /> My Bookings
              </button>
              <div className="dropdown-divider" />
              <button
                type="button"
                className="dropdown-item danger"
                role="menuitem"
                onClick={handleLogout}
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
