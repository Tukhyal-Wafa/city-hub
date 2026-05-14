import React, { useState, useEffect } from "react";
import {
  Package,
  Star,
  TrendingUp,
  Clock,
  MapPin,
  Edit,
  LogOut,
  ExternalLink,
  Phone,
  CheckCircle,
  XCircle,
  Plus,
  Trash2,
  Save,
  X,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useApp } from "../../contexts/AppContext";
import "./ProviderDashboard.css";

const SERVICES_KEY = "cityhub_provider_services";

const statusColors = {
  Pending: { bg: "rgba(252,163,17,0.12)", color: "#D4AF37" },
  Accepted: { bg: "rgba(26,115,232,0.12)", color: "#60A5FA" },
  Completed: { bg: "rgba(34,197,94,0.12)", color: "#22c55e" },
  Cancelled: { bg: "rgba(229,62,62,0.12)", color: "#EF4444" },
};

const SERVICE_CATEGORIES = [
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
const LAHORE_AREAS = [
  "DHA",
  "Gulberg",
  "Johar Town",
  "Model Town",
  "Bahria Town",
  "Cantt",
  "Walled City",
  "Iqbal Town",
  "Faisal Town",
  "Allama Iqbal Town",
  "Shadman",
  "Garden Town",
  "Cavalry Ground",
  "Askari",
  "Other",
];

function getProviderServices(userId) {
  try {
    return JSON.parse(localStorage.getItem(`${SERVICES_KEY}_${userId}`)) || [];
  } catch {
    return [];
  }
}

function saveProviderServices(userId, services) {
  localStorage.setItem(`${SERVICES_KEY}_${userId}`, JSON.stringify(services));
}

export default function ProviderDashboard() {
  const { currentUser, logout, updateUser } = useAuth();
  const { bookings } = useApp();
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [availability, setAvailability] = useState(true);
  const [myServices, setMyServices] = useState(() =>
    getProviderServices(currentUser?.id),
  );
  const [showAddService, setShowAddService] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || "",
    phone: currentUser?.phone || "",
    serviceCategory: currentUser?.serviceCategory || "",
    businessName: currentUser?.businessName || "",
    location: currentUser?.location || "",
    area: "",
    about: currentUser?.about || "",
    priceMin: "",
    priceMax: "",
    experience: "",
  });
  const [newService, setNewService] = useState({
    name: "",
    category: "",
    price: "",
    area: "",
    description: "",
    phone: "",
  });

  useEffect(() => {
    if (!currentUser) return;
    setProfileForm({
      name: currentUser.name || "",
      phone: currentUser.phone || "",
      serviceCategory: currentUser.serviceCategory || "",
      businessName: currentUser.businessName || "",
      location: currentUser.location || "",
      area: currentUser.area || "",
      about: currentUser.about || "",
      priceMin: currentUser.priceMin || "",
      priceMax: currentUser.priceMax || "",
      experience: currentUser.experience || "",
    });
  }, [currentUser]);

  const tabs = ["Dashboard", "My Services", "Bookings", "Earnings", "Profile"];

  // Real bookings for this provider
  const myBookings = bookings.filter(
    (b) =>
      b.provider === currentUser?.name ||
      b.provider === currentUser?.businessName ||
      b.providerName === currentUser?.name,
  );
  const completedCount = myBookings.filter(
    (b) => b.status === "Completed",
  ).length;
  const pendingCount = myBookings.filter((b) => b.status === "Pending").length;
  const totalEarned = myBookings
    .filter((b) => b.paymentStatus === "Paid")
    .reduce((s, b) => s + (b.price || 0), 0);

  const providerStats = [
    {
      label: "My Services",
      value: myServices.length || 0,
      icon: Package,
      color: "#D4AF37",
      bg: "rgba(252,163,17,0.12)",
    },
    {
      label: "Bookings",
      value: myBookings.length || 0,
      icon: Star,
      color: "#FBBF24",
      bg: "rgba(249,171,0,0.12)",
    },
    {
      label: "Earned (PKR)",
      value: totalEarned > 0 ? totalEarned.toLocaleString() : "0",
      icon: TrendingUp,
      color: "#22c55e",
      bg: "rgba(34,197,94,0.12)",
    },
    {
      label: "Pending",
      value: pendingCount || 0,
      icon: Clock,
      color: "#f472b6",
      bg: "rgba(244,114,182,0.12)",
    },
  ];

  if (!currentUser) return null;

  const handleAddService = () => {
    if (!newService.name || !newService.category || !newService.price) {
      alert("Please fill in service name, category, and price");
      return;
    }
    const service = {
      id: Date.now(),
      ...newService,
      providerId: currentUser?.id,
      providerName: currentUser?.name,
      createdAt: new Date().toLocaleDateString(),
      active: true,
    };
    const updated = [...myServices, service];
    setMyServices(updated);
    saveProviderServices(currentUser?.id, updated);
    setNewService({
      name: "",
      category: "",
      price: "",
      area: "",
      description: "",
      phone: "",
    });
    setShowAddService(false);
  };

  const handleDeleteService = (id) => {
    if (!window.confirm("Delete this service?")) return;
    const updated = myServices.filter((s) => s.id !== id);
    setMyServices(updated);
    saveProviderServices(currentUser?.id, updated);
  };

  const handleToggleService = (id) => {
    const updated = myServices.map((s) =>
      s.id === id ? { ...s, active: !s.active } : s,
    );
    setMyServices(updated);
    saveProviderServices(currentUser?.id, updated);
  };

  const handleSaveProfile = () => {
    updateUser({
      name: profileForm.name,
      phone: profileForm.phone,
      serviceCategory: profileForm.serviceCategory,
      businessName: profileForm.businessName,
      location: profileForm.location,
      about: profileForm.about,
    });
    setEditingProfile(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="provider-page">
      {/* Header */}
      <div className="provider-header">
        <div className="provider-header-left">
          <img
            src={currentUser?.avatar}
            alt={currentUser?.name}
            className="provider-avatar"
          />
          <div>
            <div className="provider-name">
              {currentUser?.businessName || currentUser?.name}
            </div>
            <div className="provider-category">
              🔧 {currentUser?.serviceCategory || "Service Provider"} ·{" "}
              {currentUser?.location || "Lahore"}
            </div>
            <div
              className={`provider-status-badge ${availability ? "online" : "offline"}`}
            >
              {availability ? "🟢 Available for bookings" : "🔴 Not available"}
            </div>
          </div>
        </div>
        <div className="provider-header-right">
          <div className="availability-toggle">
            <span>{availability ? "Online" : "Offline"}</span>
            <div
              className={`toggle-switch ${availability ? "on" : "off"}`}
              onClick={() => setAvailability(!availability)}
            >
              <div className="toggle-thumb" />
            </div>
          </div>
          <button className="provider-logout-btn" onClick={logout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="provider-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`provider-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="provider-content provider-tab-panel">
        {/* ── Dashboard ── */}
        {activeTab === "Dashboard" && (
          <div className="provider-dashboard">
            <div className="provider-stats-grid">
              {providerStats.map((stat, i) => (
                <div key={i} className="provider-stat-card card-hover">
                  <div className="pstat-icon" style={{ background: stat.bg }}>
                    <stat.icon size={20} color={stat.color} />
                  </div>
                  <div className="pstat-value">{stat.value}</div>
                  <div className="pstat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Recent bookings */}
            <div className="provider-section">
              <div className="section-header-row">
                <h3>Recent Bookings</h3>
                <button
                  className="view-all-link"
                  onClick={() => setActiveTab("Bookings")}
                >
                  View All
                </button>
              </div>
              {myBookings.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📦</div>
                  <p>
                    No bookings yet. Add your services to start receiving
                    bookings.
                  </p>
                  <button
                    className="add-service-btn"
                    onClick={() => setActiveTab("My Services")}
                  >
                    <Plus size={16} /> Add a Service
                  </button>
                </div>
              ) : (
                <div className="requests-list">
                  {myBookings.slice(0, 4).map((b) => (
                    <div key={b.id} className="request-card">
                      <div className="request-info">
                        <div className="request-client">{b.name}</div>
                        <div className="request-service">{b.type}</div>
                        <div className="request-meta">
                          <Clock size={12} />
                          <span>{b.date}</span>
                          <MapPin size={12} />
                          <span>{b.address}</span>
                        </div>
                      </div>
                      <div className="request-right">
                        <div className="request-price">
                          PKR {b.price?.toLocaleString()}
                        </div>
                        <div
                          className="request-status"
                          style={{
                            background: statusColors[b.status]?.bg,
                            color: statusColors[b.status]?.color,
                          }}
                        >
                          {b.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Platform links */}
            <div className="provider-section">
              <h3>Grow Your Business Online</h3>
              <div className="provider-platform-links">
                {[
                  {
                    label: "List on Karsaaz.app",
                    url: "https://karsaaz.app",
                    icon: "🔧",
                    desc: "Certified service platform",
                  },
                  {
                    label: "The Handyman PK",
                    url: "https://www.thehandyman.com.pk/booking",
                    icon: "🛠️",
                    desc: "PEC registered platform",
                  },
                  {
                    label: "Juldi.pk",
                    url: "https://juldi.pk",
                    icon: "⚡",
                    desc: "Quick home services",
                  },
                ].map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="platform-link-card"
                  >
                    <span className="pl-icon">{link.icon}</span>
                    <div className="pl-info">
                      <div className="pl-label">{link.label}</div>
                      <div className="pl-desc">{link.desc}</div>
                    </div>
                    <ExternalLink size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── My Services ── */}
        {activeTab === "My Services" && (
          <div className="provider-section">
            <div className="section-header-row">
              <h3>My Services ({myServices.length})</h3>
              <button
                className="add-service-btn"
                onClick={() => setShowAddService(true)}
              >
                <Plus size={16} /> Add Service
              </button>
            </div>

            {/* Add Service Form */}
            {showAddService && (
              <div className="add-service-form">
                <div className="form-header">
                  <h4>Add New Service</h4>
                  <button
                    className="close-form-btn"
                    onClick={() => setShowAddService(false)}
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="form-grid">
                  <div className="form-field">
                    <label>Service Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Electrical Wiring"
                      value={newService.name}
                      onChange={(e) =>
                        setNewService({ ...newService, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-field">
                    <label>Category *</label>
                    <select
                      value={newService.category}
                      onChange={(e) =>
                        setNewService({
                          ...newService,
                          category: e.target.value,
                        })
                      }
                    >
                      <option value="">Select category</option>
                      {SERVICE_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Price Range (PKR) *</label>
                    <input
                      type="text"
                      placeholder="e.g. 500 - 2,000"
                      value={newService.price}
                      onChange={(e) =>
                        setNewService({ ...newService, price: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-field">
                    <label>Service Area</label>
                    <select
                      value={newService.area}
                      onChange={(e) =>
                        setNewService({ ...newService, area: e.target.value })
                      }
                    >
                      <option value="">Select area</option>
                      {LAHORE_AREAS.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Contact Phone</label>
                    <input
                      type="tel"
                      placeholder="+92 300 0000000"
                      value={newService.phone}
                      onChange={(e) =>
                        setNewService({ ...newService, phone: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-field full-width">
                    <label>Description</label>
                    <textarea
                      placeholder="Describe your service..."
                      value={newService.description}
                      onChange={(e) =>
                        setNewService({
                          ...newService,
                          description: e.target.value,
                        })
                      }
                      rows={3}
                    />
                  </div>
                </div>
                <div className="form-actions">
                  <button
                    className="save-service-btn"
                    onClick={handleAddService}
                  >
                    <Save size={16} /> Save Service
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={() => setShowAddService(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {myServices.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🔧</div>
                <p>
                  No services added yet. Add your first service to start
                  receiving bookings.
                </p>
              </div>
            ) : (
              <div className="my-services-list">
                {myServices.map((service) => (
                  <div
                    key={service.id}
                    className={`my-service-card ${!service.active ? "inactive" : ""}`}
                  >
                    <div className="my-service-info">
                      <div className="my-service-name">{service.name}</div>
                      <div className="my-service-meta">
                        <span className="service-cat-tag">
                          {service.category}
                        </span>
                        <span>📍 {service.area || "Lahore"}</span>
                        <span>💰 PKR {service.price}</span>
                        {service.phone && (
                          <a
                            href={`tel:${service.phone}`}
                            className="service-phone-link"
                          >
                            <Phone size={12} /> {service.phone}
                          </a>
                        )}
                      </div>
                      {service.description && (
                        <div className="my-service-desc">
                          {service.description}
                        </div>
                      )}
                      <div className="my-service-date">
                        Added {service.createdAt}
                      </div>
                    </div>
                    <div className="my-service-actions">
                      <button
                        className={`toggle-active-btn ${service.active ? "active" : "inactive"}`}
                        onClick={() => handleToggleService(service.id)}
                        title={service.active ? "Deactivate" : "Activate"}
                      >
                        {service.active ? (
                          <CheckCircle size={16} />
                        ) : (
                          <XCircle size={16} />
                        )}
                        {service.active ? "Active" : "Inactive"}
                      </button>
                      <button
                        className="delete-service-btn"
                        onClick={() => handleDeleteService(service.id)}
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Bookings ── */}
        {activeTab === "Bookings" && (
          <div className="provider-section">
            <h3>All Bookings ({myBookings.length})</h3>
            {myBookings.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📦</div>
                <p>
                  No bookings yet. Add services to start receiving bookings from
                  users.
                </p>
              </div>
            ) : (
              <div className="requests-list">
                {myBookings.map((b) => (
                  <div key={b.id} className="request-card">
                    <div className="request-info">
                      <div className="request-client">{b.name}</div>
                      <div className="request-service">
                        {b.type} · {b.bookingId}
                      </div>
                      <div className="request-meta">
                        <Clock size={12} />
                        <span>
                          {b.date} · {b.time}
                        </span>
                        <MapPin size={12} />
                        <span>{b.address}</span>
                      </div>
                      <div className="request-meta">
                        <Phone size={12} />
                        <a
                          href={`tel:${b.phone}`}
                          style={{
                            color: "#D4AF37",
                            textDecoration: "none",
                            fontSize: 12,
                          }}
                        >
                          {b.phone}
                        </a>
                      </div>
                    </div>
                    <div className="request-right">
                      <div className="request-price">
                        PKR {b.price?.toLocaleString()}
                      </div>
                      <div
                        className="request-status"
                        style={{
                          background: statusColors[b.status]?.bg,
                          color: statusColors[b.status]?.color,
                        }}
                      >
                        {b.status}
                      </div>
                      <div
                        className="request-payment"
                        style={{ fontSize: 11, color: "#A0A0B0" }}
                      >
                        {b.paymentMethod} · {b.paymentStatus}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Earnings ── */}
        {activeTab === "Earnings" && (
          <div className="provider-section">
            <h3>Earnings Overview</h3>
            <div className="earnings-summary">
              <div className="earning-card">
                <div className="earning-label">Total Earned</div>
                <div className="earning-value">
                  PKR {totalEarned > 0 ? totalEarned.toLocaleString() : "0"}
                </div>
                <div className="earning-change">
                  From {completedCount} completed jobs
                </div>
              </div>
              <div className="earning-card">
                <div className="earning-label">Pending</div>
                <div className="earning-value">{pendingCount}</div>
                <div className="earning-change">Awaiting completion</div>
              </div>
              <div className="earning-card">
                <div className="earning-label">Services Active</div>
                <div className="earning-value">
                  {myServices.filter((s) => s.active).length}
                </div>
                <div className="earning-change">Listed on CityHub</div>
              </div>
            </div>
            {myBookings.filter((b) => b.paymentStatus === "Paid").length >
              0 && (
              <div className="earnings-history">
                <h4>Paid Bookings</h4>
                {myBookings
                  .filter((b) => b.paymentStatus === "Paid")
                  .map((b) => (
                    <div key={b.id} className="payment-row">
                      <div>
                        <div className="payment-service">{b.name}</div>
                        <div className="payment-date">
                          {b.date} · {b.paymentMethod}
                        </div>
                      </div>
                      <div className="payment-amount">
                        + PKR {b.price?.toLocaleString()}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* ── Profile ── */}
        {activeTab === "Profile" && (
          <div className="provider-section">
            <div className="section-header-row">
              <h3>Provider Profile</h3>
              {!editingProfile ? (
                <button
                  className="edit-profile-btn"
                  onClick={() => setEditingProfile(true)}
                >
                  <Edit size={16} /> Edit Profile
                </button>
              ) : (
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    className="save-service-btn"
                    onClick={handleSaveProfile}
                  >
                    <Save size={16} /> Save
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={() => setEditingProfile(false)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="provider-profile-card">
              <img
                src={currentUser?.avatar}
                alt={currentUser?.name}
                className="profile-big-avatar"
              />

              {editingProfile ? (
                <div className="form-grid">
                  {[
                    {
                      label: "Full Name",
                      key: "name",
                      type: "text",
                      placeholder: "Your full name",
                    },
                    {
                      label: "Phone",
                      key: "phone",
                      type: "tel",
                      placeholder: "+92 300 0000000",
                    },
                    {
                      label: "Business Name",
                      key: "businessName",
                      type: "text",
                      placeholder: "Your business name",
                    },
                    {
                      label: "Experience",
                      key: "experience",
                      type: "text",
                      placeholder: "e.g. 5+ years",
                    },
                    {
                      label: "Price Range",
                      key: "priceMin",
                      type: "text",
                      placeholder: "e.g. PKR 500 - 2,000",
                    },
                  ].map((field) => (
                    <div key={field.key} className="form-field">
                      <label>{field.label}</label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        value={profileForm[field.key]}
                        onChange={(e) =>
                          setProfileForm({
                            ...profileForm,
                            [field.key]: e.target.value,
                          })
                        }
                      />
                    </div>
                  ))}
                  <div className="form-field">
                    <label>Service Category</label>
                    <select
                      value={profileForm.serviceCategory}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          serviceCategory: e.target.value,
                        })
                      }
                    >
                      <option value="">Select category</option>
                      {SERVICE_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Service Area</label>
                    <select
                      value={profileForm.area}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          area: e.target.value,
                          location: `${e.target.value}, Lahore`,
                        })
                      }
                    >
                      <option value="">Select area</option>
                      {LAHORE_AREAS.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field full-width">
                    <label>About / Bio</label>
                    <textarea
                      placeholder="Describe your experience and services..."
                      value={profileForm.about}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          about: e.target.value,
                        })
                      }
                      rows={3}
                    />
                  </div>
                </div>
              ) : (
                <div className="profile-details-grid">
                  {[
                    { label: "Full Name", value: currentUser?.name },
                    { label: "Email", value: currentUser?.email },
                    { label: "Phone", value: currentUser?.phone || "Not set" },
                    {
                      label: "Business Name",
                      value: currentUser?.businessName || "Not set",
                    },
                    {
                      label: "Service Category",
                      value: currentUser?.serviceCategory || "Not set",
                    },
                    {
                      label: "Location",
                      value: currentUser?.location || "Lahore",
                    },
                    {
                      label: "Member Since",
                      value: currentUser?.createdAt || "2024",
                    },
                  ].map((item, i) => (
                    <div key={i} className="profile-detail-item">
                      <div className="detail-label">{item.label}</div>
                      <div className="detail-value">{item.value}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
