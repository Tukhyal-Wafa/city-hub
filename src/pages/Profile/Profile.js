import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Package,
  Star,
  Settings,
  Bell,
  Globe,
  LogOut,
  ChevronRight,
  Edit,
  Save,
  X,
  Camera,
  User,
  Lock,
  CheckCircle,
  Trash2,
  Plus,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useApp } from "../../contexts/AppContext";
import "./Profile.css";

const REVIEWS_KEY = "cityhub_user_reviews";
const loadReviews = (uid) => {
  try {
    return JSON.parse(localStorage.getItem(REVIEWS_KEY + "_" + uid)) || [];
  } catch {
    return [];
  }
};
const saveReviews = (uid, r) => {
  localStorage.setItem(REVIEWS_KEY + "_" + uid, JSON.stringify(r));
};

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
  "Garden Town",
  "Shadman",
  "Other",
];

// Avatar picker — uses Unsplash random portraits
const AVATAR_OPTIONS = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
  "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=200&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
];

export default function Profile() {
  const { currentUser, logout, updateUser } = useAuth();
  const { bookings, savedItems } = useApp();
  const navigate = useNavigate();
  const user = currentUser;

  // ── Edit states ──
  const [activeTab, setActiveTab] = useState("profile"); // profile | reviews | security | saved
  const [editing, setEditing] = useState(false);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showBecomeProvider, setShowBecomeProvider] = useState(false);

  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    location: user?.location || "",
    area: user?.area || "",
    bio: user?.bio || "",
    website: user?.website || "",
    avatar: user?.avatar || "",
  });

  const [providerForm, setProviderForm] = useState({
    serviceCategory: "",
    businessName: "",
    experience: "",
    priceMin: "",
    priceMax: "",
    about: "",
    area: "",
    phone: user?.phone || "",
  });

  const [pwForm, setPwForm] = useState({ current: "", newPw: "", confirm: "" });
  const [pwError, setPwError] = useState("");

  // ── Reviews ──
  const [reviews, setReviews] = useState(() => loadReviews(user?.id));
  const [showAddReview, setShowAddReview] = useState(false);
  const [newReview, setNewReview] = useState({
    target: "",
    rating: 5,
    comment: "",
    type: "Service",
  });

  const completedBookings = bookings.filter(
    (b) => b.status === "Completed",
  ).length;
  const activeBookings = bookings.filter((b) =>
    ["Pending", "Accepted", "Confirmed"].includes(b.status),
  ).length;

  // ── Handlers ──
  const handleSave = () => {
    updateUser({ ...form });
    setEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleAvatarSelect = (url) => {
    setForm((p) => ({ ...p, avatar: url }));
    updateUser({ avatar: url });
    setShowAvatarPicker(false);
  };

  const handleAvatarUrl = (url) => {
    if (!url.startsWith("http")) return;
    setForm((p) => ({ ...p, avatar: url }));
    updateUser({ avatar: url });
    setShowAvatarPicker(false);
  };

  const handlePasswordChange = () => {
    setPwError("");
    if (pwForm.current !== user?.password) {
      setPwError("Current password is incorrect");
      return;
    }
    if (pwForm.newPw.length < 6) {
      setPwError("New password must be at least 6 characters");
      return;
    }
    if (pwForm.newPw !== pwForm.confirm) {
      setPwError("Passwords do not match");
      return;
    }
    updateUser({ password: pwForm.newPw });
    setPwForm({ current: "", newPw: "", confirm: "" });
    setShowPasswordModal(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleAddReview = () => {
    if (!newReview.target || !newReview.comment) {
      alert("Please fill in all fields");
      return;
    }
    const review = {
      id: Date.now(),
      ...newReview,
      date: new Date().toLocaleDateString("en-PK", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      userName: user?.name,
      userAvatar: user?.avatar,
    };
    const updated = [review, ...reviews];
    setReviews(updated);
    saveReviews(user?.id, updated);
    setNewReview({ target: "", rating: 5, comment: "", type: "Service" });
    setShowAddReview(false);
  };

  const handleDeleteReview = (id) => {
    const updated = reviews.filter((r) => r.id !== id);
    setReviews(updated);
    saveReviews(user?.id, updated);
  };
  const handleBecomeProvider = () => {
    if (!providerForm.serviceCategory || !providerForm.businessName) {
      alert('Please fill in all required fields');
      return;
    }

    // Update user role and provider details
    updateUser({
      role: 'provider',
      serviceCategory: providerForm.serviceCategory,
      businessName: providerForm.businessName,
      experience: providerForm.experience,
      priceMin: providerForm.priceMin,
      priceMax: providerForm.priceMax,
      about: providerForm.about,
      area: providerForm.area,
      phone: providerForm.phone,
      location: providerForm.area ? `${providerForm.area}, Lahore` : user?.location,
    });

    setShowBecomeProvider(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
    // Redirect to provider dashboard after a short delay
    setTimeout(() => navigate('/provider'), 1000);
  };
  const tabs = [
    { id: "profile", label: "👤 Profile" },
    { id: "reviews", label: "⭐ Reviews" },
    { id: "saved", label: "❤️ Saved" },
    { id: "security", label: "🔒 Security" },
  ];

  return (
    <div className="profile-page">
      <div className="profile-main">
        {/* ── Profile Card ── */}
        <div className="profile-card">
          <div className="profile-cover">
            <div className="cover-gradient" />
          </div>
          <div className="profile-info">
            <div className="profile-avatar-wrapper">
              <img
                src={form.avatar || user?.avatar}
                alt={user?.name}
                className="profile-avatar"
              />
              <button
                className="edit-avatar-btn"
                onClick={() => setShowAvatarPicker(true)}
                title="Change photo"
              >
                <Camera size={13} />
              </button>
            </div>
            <div className="profile-details">
              {editing ? (
                <input
                  className="profile-name-input"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Your name"
                />
              ) : (
                <h2 className="profile-name">{user?.name}</h2>
              )}
              <div className="profile-role-badge">{user?.role}</div>
              <div className="profile-meta">
                <div className="profile-meta-item">
                  <Mail size={13} />
                  <span>{user?.email}</span>
                </div>
                {editing ? (
                  <div className="profile-meta-item">
                    <Phone size={13} />
                    <input
                      className="meta-input"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      placeholder="+92 300 0000000"
                    />
                  </div>
                ) : (
                  <div className="profile-meta-item">
                    <Phone size={13} />
                    <span>{user?.phone || "Add phone number"}</span>
                  </div>
                )}
                {editing ? (
                  <div className="profile-meta-item">
                    <MapPin size={13} />
                    <select
                      className="meta-input"
                      value={form.area}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          area: e.target.value,
                          location: e.target.value + ", Lahore",
                        }))
                      }
                    >
                      <option value="">Select area</option>
                      {LAHORE_AREAS.map((a) => (
                        <option key={a} value={a}>
                          {a}, Lahore
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="profile-meta-item">
                    <MapPin size={13} />
                    <span>{user?.location || "Lahore, Pakistan"}</span>
                  </div>
                )}
                {editing && (
                  <div className="profile-meta-item">
                    <Globe size={13} />
                    <input
                      className="meta-input"
                      value={form.website}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, website: e.target.value }))
                      }
                      placeholder="Your website (optional)"
                    />
                  </div>
                )}
              </div>
              {editing && (
                <textarea
                  className="profile-bio-input"
                  value={form.bio}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, bio: e.target.value }))
                  }
                  placeholder="Write a short bio about yourself..."
                  rows={2}
                />
              )}
              {!editing && user?.bio && (
                <p className="profile-bio">{user.bio}</p>
              )}
            </div>
            <div className="profile-edit-actions">
              {editing ? (
                <>
                  <button className="save-profile-btn" onClick={handleSave}>
                    <Save size={15} /> Save
                  </button>
                  <button
                    className="cancel-edit-btn"
                    onClick={() => {
                      setEditing(false);
                      setForm({
                        name: user?.name,
                        phone: user?.phone,
                        location: user?.location,
                        area: user?.area,
                        bio: user?.bio,
                        website: user?.website,
                        avatar: user?.avatar,
                      });
                    }}
                  >
                    <X size={15} />
                  </button>
                </>
              ) : (
                <button
                  className="edit-profile-btn"
                  onClick={() => setEditing(true)}
                >
                  <Edit size={15} /> Edit Profile
                </button>
              )}
            </div>
          </div>

          {/* Become Provider Button for regular users */}
          {user?.role === 'user' && (
            <div className="become-provider-section">
              <button
                className="become-provider-btn"
                onClick={() => setShowBecomeProvider(true)}
              >
                <Package size={16} /> Become a Provider
              </button>
              <p className="provider-info">
                Start offering services on CityHub and earn money from your skills!
              </p>
            </div>
          )}

          {saveSuccess && (
            <div className="save-success-bar">
              <CheckCircle size={16} /> Profile updated successfully!
            </div>
          )}

          <div className="profile-stats">
            {[
              { value: bookings.length, label: "Bookings" },
              { value: activeBookings, label: "Active" },
              { value: completedBookings, label: "Completed" },
              { value: savedItems.length, label: "Saved" },
              { value: reviews.length, label: "Reviews" },
            ].map((s, i) => (
              <div key={i} className="profile-stat">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="profile-tabs">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={"profile-tab " + (activeTab === t.id ? "active" : "")}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ── Profile Tab ── */}
        {activeTab === "profile" && (
          <div className="profile-section">
            <div className="section-header-row">
              <h3>Personal Information</h3>
              {!editing && (
                <button
                  className="edit-inline-btn"
                  onClick={() => setEditing(true)}
                >
                  <Edit size={14} /> Edit
                </button>
              )}
            </div>
            <div className="info-grid">
              {[
                { label: "Full Name", value: user?.name, icon: User },
                { label: "Email", value: user?.email, icon: Mail },
                { label: "Phone", value: user?.phone || "—", icon: Phone },
                {
                  label: "Location",
                  value: user?.location || "—",
                  icon: MapPin,
                },
                { label: "Role", value: user?.role, icon: Settings },
                {
                  label: "Member Since",
                  value: user?.createdAt || "2024",
                  icon: Star,
                },
                { label: "Website", value: user?.website || "—", icon: Globe },
                {
                  label: "Bio",
                  value: user?.bio || "—",
                  icon: User,
                  full: true,
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={"info-item" + (item.full ? " full" : "")}
                >
                  <div className="info-label">
                    <item.icon size={13} /> {item.label}
                  </div>
                  <div className="info-value">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="section-header-row" style={{ marginTop: 20 }}>
              <h3>My Bookings</h3>
              <button
                className="edit-inline-btn"
                onClick={() => navigate("/bookings")}
              >
                View All
              </button>
            </div>
            {bookings.slice(0, 4).map((b) => (
              <div
                key={b.id}
                className="booking-mini-card"
                onClick={() => navigate("/bookings/" + b.id)}
              >
                <img src={b.providerImage} alt={b.provider} />
                <div className="bmc-info">
                  <div className="bmc-name">{b.name}</div>
                  <div className="bmc-date">{b.date}</div>
                </div>
                <span
                  className={
                    "bmc-status status-" +
                    b.status.toLowerCase().replace(" ", "-")
                  }
                >
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* ── Reviews Tab ── */}
        {activeTab === "reviews" && (
          <div className="profile-section">
            <div className="section-header-row">
              <h3>My Reviews ({reviews.length})</h3>
              <button
                className="edit-inline-btn"
                onClick={() => setShowAddReview(!showAddReview)}
              >
                <Plus size={14} /> Write Review
              </button>
            </div>

            {showAddReview && (
              <div className="add-review-form">
                <div className="review-form-row">
                  <div className="review-form-field">
                    <label>Type</label>
                    <select
                      value={newReview.type}
                      onChange={(e) =>
                        setNewReview((p) => ({ ...p, type: e.target.value }))
                      }
                    >
                      {[
                        "Service",
                        "Hotel",
                        "Restaurant",
                        "Job",
                        "Car Rental",
                      ].map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="review-form-field">
                    <label>Name / Business</label>
                    <input
                      type="text"
                      placeholder="e.g. Pearl Continental Hotel"
                      value={newReview.target}
                      onChange={(e) =>
                        setNewReview((p) => ({ ...p, target: e.target.value }))
                      }
                    />
                  </div>
                  <div className="review-form-field">
                    <label>Rating</label>
                    <div className="star-picker">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          className={
                            "star-btn " +
                            (n <= newReview.rating ? "filled" : "")
                          }
                          onClick={() =>
                            setNewReview((p) => ({ ...p, rating: n }))
                          }
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <textarea
                  className="review-textarea"
                  placeholder="Share your experience..."
                  value={newReview.comment}
                  onChange={(e) =>
                    setNewReview((p) => ({ ...p, comment: e.target.value }))
                  }
                  rows={3}
                />
                <div className="review-form-actions">
                  <button
                    className="submit-review-btn"
                    onClick={handleAddReview}
                  >
                    <Save size={14} /> Submit Review
                  </button>
                  <button
                    className="cancel-review-btn"
                    onClick={() => setShowAddReview(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {reviews.length === 0 ? (
              <div className="empty-reviews">
                <div style={{ fontSize: 40, marginBottom: 10 }}>⭐</div>
                <p>
                  No reviews yet. Share your experience with services and
                  hotels!
                </p>
                <button
                  className="edit-inline-btn"
                  onClick={() => setShowAddReview(true)}
                >
                  <Plus size={14} /> Write Your First Review
                </button>
              </div>
            ) : (
              <div className="reviews-list">
                {reviews.map((r) => (
                  <div key={r.id} className="review-card">
                    <div className="review-header">
                      <div className="review-target-info">
                        <span className="review-type-badge">{r.type}</span>
                        <span className="review-target">{r.target}</span>
                      </div>
                      <div className="review-header-right">
                        <div className="review-stars">
                          {"★".repeat(r.rating)}
                          {"☆".repeat(5 - r.rating)}
                        </div>
                        <button
                          className="delete-review-btn"
                          onClick={() => handleDeleteReview(r.id)}
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    <p className="review-comment">{r.comment}</p>
                    <div className="review-date">{r.date}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Saved Tab ── */}
        {activeTab === "saved" && (
          <div className="profile-section">
            <h3>Saved Items ({savedItems.length})</h3>
            {savedItems.length === 0 ? (
              <div className="empty-reviews">
                <div style={{ fontSize: 40, marginBottom: 10 }}>❤️</div>
                <p>
                  No saved items yet. Heart hotels, services, and restaurants to
                  save them here.
                </p>
              </div>
            ) : (
              <div className="saved-grid">
                {savedItems.map((item, i) => (
                  <div key={i} className="saved-item-card">
                    <img src={item.image} alt={item.name} />
                    <div className="saved-item-info">
                      <div className="saved-item-name">{item.name}</div>
                      <div className="saved-item-type">{item.type}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Security Tab ── */}
        {activeTab === "security" && (
          <div className="profile-section">
            <h3>Security Settings</h3>
            <div className="security-items">
              <div className="security-item">
                <div className="security-item-info">
                  <div className="security-item-title">
                    <Lock size={16} /> Change Password
                  </div>
                  <div className="security-item-desc">
                    Update your account password
                  </div>
                </div>
                <button
                  className="edit-inline-btn"
                  onClick={() => setShowPasswordModal(true)}
                >
                  Change
                </button>
              </div>
              <div className="security-item">
                <div className="security-item-info">
                  <div className="security-item-title">
                    <Mail size={16} /> Email Address
                  </div>
                  <div className="security-item-desc">{user?.email}</div>
                </div>
                <span className="verified-tag-sm">✓ Verified</span>
              </div>
              <div className="security-item">
                <div className="security-item-info">
                  <div className="security-item-title">
                    <User size={16} /> Account Role
                  </div>
                  <div className="security-item-desc">{user?.role} account</div>
                </div>
                <span className="role-badge-sm">{user?.role}</span>
              </div>
              <div
                className="security-item danger-item"
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                <div className="security-item-info">
                  <div
                    className="security-item-title"
                    style={{ color: "#EF4444" }}
                  >
                    <LogOut size={16} /> Sign Out
                  </div>
                  <div className="security-item-desc">
                    Log out of your account
                  </div>
                </div>
                <ChevronRight size={16} color="#EF4444" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Right Sidebar ── */}
      <div className="profile-sidebar">
        <div className="wallet-card">
          <div className="wallet-icon">💰</div>
          <div className="wallet-label">Wallet Balance</div>
          <div className="wallet-amount">
            PKR {(user?.wallet || 0).toLocaleString()}
          </div>
          <button className="add-money-btn">Add Money</button>
        </div>

        <div className="recent-bookings-card">
          <h3>Recent Bookings</h3>
          {bookings.slice(0, 3).map((booking) => (
            <div
              key={booking.id}
              className="recent-booking-item"
              onClick={() => navigate("/bookings/" + booking.id)}
            >
              <img src={booking.providerImage} alt={booking.provider} />
              <div className="recent-booking-info">
                <div className="recent-booking-name">{booking.name}</div>
                <div className="recent-booking-date">{booking.date}</div>
              </div>
              <div
                className={
                  "status-dot " + booking.status.toLowerCase().replace(" ", "-")
                }
              />
            </div>
          ))}
          <button
            className="view-all-bookings"
            onClick={() => navigate("/bookings")}
          >
            View All Bookings
          </button>
        </div>

        <div className="quick-links-card">
          <h3>Quick Links</h3>
          {[
            { label: "My Bookings", path: "/bookings", icon: Package },
            { label: "Explore", path: "/explore", icon: Globe },
            { label: "Services", path: "/services", icon: Settings },
            { label: "Emergency", path: "/emergency", icon: Bell },
          ].map((l, i) => (
            <div
              key={i}
              className="quick-link-item"
              onClick={() => navigate(l.path)}
            >
              <div className="menu-item-icon">
                <l.icon size={16} color="#D4AF37" />
              </div>
              <span>{l.label}</span>
              <ChevronRight size={14} color="#606070" />
            </div>
          ))}
        </div>
      </div>

      {/* ── Avatar Picker Modal ── */}
      {showAvatarPicker && (
        <div
          className="modal-overlay"
          onClick={() => setShowAvatarPicker(false)}
        >
          <div className="avatar-modal" onClick={(e) => e.stopPropagation()}>
            <div className="avatar-modal-header">
              <h3>Change Profile Photo</h3>
              <button
                className="modal-close"
                onClick={() => setShowAvatarPicker(false)}
              >
                <X size={18} />
              </button>
            </div>

            {/* ── Upload from computer ── */}
            <div className="avatar-upload-section">
              <label className="upload-from-pc-btn" htmlFor="avatar-file-input">
                <Camera size={16} /> Upload from Computer
              </label>
              <input
                id="avatar-file-input"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  if (file.size > 5 * 1024 * 1024) {
                    alert("Image must be under 5MB");
                    return;
                  }
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    const dataUrl = ev.target.result;
                    setForm((p) => ({ ...p, avatar: dataUrl }));
                    updateUser({ avatar: dataUrl });
                    setShowAvatarPicker(false);
                  };
                  reader.readAsDataURL(file);
                  e.target.value = ""; // reset so same file can be picked again
                }}
              />
              <span className="upload-hint">JPG, PNG, GIF · Max 5MB</span>
            </div>

            <div className="avatar-divider">
              <span>or choose a preset</span>
            </div>

            <p className="avatar-modal-sub">
              Choose from presets or paste an image URL
            </p>
            <div className="avatar-grid">
              {AVATAR_OPTIONS.map((url, i) => (
                <div
                  key={i}
                  className={
                    "avatar-option " + (form.avatar === url ? "selected" : "")
                  }
                  onClick={() => handleAvatarSelect(url)}
                >
                  <img src={url} alt={"Avatar " + (i + 1)} />
                  {form.avatar === url && <div className="avatar-check">✓</div>}
                </div>
              ))}
            </div>
            <div className="avatar-url-row">
              <input
                type="text"
                placeholder="Or paste image URL (https://...)"
                className="avatar-url-input"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAvatarUrl(e.target.value);
                }}
              />
              <button
                className="avatar-url-btn"
                onClick={(e) => handleAvatarUrl(e.target.previousSibling.value)}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Password Modal ── */}
      {showPasswordModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowPasswordModal(false)}
        >
          <div className="password-modal" onClick={(e) => e.stopPropagation()}>
            <div className="avatar-modal-header">
              <h3>Change Password</h3>
              <button
                className="modal-close"
                onClick={() => setShowPasswordModal(false)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="pw-form">
              {[
                {
                  key: "current",
                  label: "Current Password",
                  placeholder: "Enter current password",
                },
                {
                  key: "newPw",
                  label: "New Password",
                  placeholder: "Min 6 characters",
                },
                {
                  key: "confirm",
                  label: "Confirm Password",
                  placeholder: "Repeat new password",
                },
              ].map((f) => (
                <div key={f.key} className="pw-field">
                  <label>{f.label}</label>
                  <input
                    type="password"
                    placeholder={f.placeholder}
                    value={pwForm[f.key]}
                    onChange={(e) =>
                      setPwForm((p) => ({ ...p, [f.key]: e.target.value }))
                    }
                  />
                </div>
              ))}
              {pwError && <div className="pw-error">⚠️ {pwError}</div>}
              <button
                className="save-profile-btn"
                style={{ width: "100%", marginTop: 8 }}
                onClick={handlePasswordChange}
              >
                <Save size={15} /> Update Password
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Become Provider Modal ── */}
      {showBecomeProvider && (
        <div
          className="modal-overlay"
          onClick={() => setShowBecomeProvider(false)}
        >
          <div className="provider-modal" onClick={(e) => e.stopPropagation()}>
            <div className="avatar-modal-header">
              <h3>Become a Provider</h3>
              <button
                className="modal-close"
                onClick={() => setShowBecomeProvider(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="provider-form">
              <div className="provider-intro">
                <Package size={24} color="#22c55e" />
                <p>
                  Join CityHub as a service provider and start earning money from
                  your skills! Fill out the details below to get started.
                </p>
              </div>

              <div className="provider-form-grid">
                <div className="provider-field">
                  <label>Service Category *</label>
                  <select
                    value={providerForm.serviceCategory}
                    onChange={(e) =>
                      setProviderForm((p) => ({
                        ...p,
                        serviceCategory: e.target.value,
                      }))
                    }
                    required
                  >
                    <option value="">Select your service</option>
                    <option value="Electrician">Electrician</option>
                    <option value="Plumber">Plumber</option>
                    <option value="AC Repair">AC Repair</option>
                    <option value="House Cleaning">House Cleaning</option>
                    <option value="Movers">Movers</option>
                    <option value="Carpenter">Carpenter</option>
                    <option value="Painter">Painter</option>
                    <option value="Driver">Driver</option>
                    <option value="Cook">Cook</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="provider-field">
                  <label>Business Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Ali's Electric Works"
                    value={providerForm.businessName}
                    onChange={(e) =>
                      setProviderForm((p) => ({
                        ...p,
                        businessName: e.target.value,
                      }))
                    }
                    required
                  />
                </div>

                <div className="provider-field">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+92 300 0000000"
                    value={providerForm.phone}
                    onChange={(e) =>
                      setProviderForm((p) => ({
                        ...p,
                        phone: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="provider-field">
                  <label>Service Area</label>
                  <select
                    value={providerForm.area}
                    onChange={(e) =>
                      setProviderForm((p) => ({
                        ...p,
                        area: e.target.value,
                      }))
                    }
                  >
                    <option value="">Select area</option>
                    {LAHORE_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}, Lahore
                      </option>
                    ))}
                  </select>
                </div>

                <div className="provider-field">
                  <label>Years of Experience</label>
                  <select
                    value={providerForm.experience}
                    onChange={(e) =>
                      setProviderForm((p) => ({
                        ...p,
                        experience: e.target.value,
                      }))
                    }
                  >
                    <option value="">Select experience</option>
                    <option value="1-2 years">1-2 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="6-10 years">6-10 years</option>
                    <option value="10+ years">10+ years</option>
                  </select>
                </div>

                <div className="provider-field">
                  <label>Price Range (PKR)</label>
                  <div className="price-range">
                    <input
                      type="number"
                      placeholder="Min"
                      value={providerForm.priceMin}
                      onChange={(e) =>
                        setProviderForm((p) => ({
                          ...p,
                          priceMin: e.target.value,
                        }))
                      }
                    />
                    <span>to</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={providerForm.priceMax}
                      onChange={(e) =>
                        setProviderForm((p) => ({
                          ...p,
                          priceMax: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="provider-field full-width">
                  <label>About Your Services</label>
                  <textarea
                    placeholder="Describe your services, expertise, and what makes you stand out..."
                    value={providerForm.about}
                    onChange={(e) =>
                      setProviderForm((p) => ({
                        ...p,
                        about: e.target.value,
                      }))
                    }
                    rows={3}
                  />
                </div>
              </div>

              <div className="provider-form-actions">
                <button
                  className="cancel-provider-btn"
                  onClick={() => setShowBecomeProvider(false)}
                >
                  Cancel
                </button>
                <button
                  className="become-provider-submit-btn"
                  onClick={handleBecomeProvider}
                >
                  <Package size={16} /> Become a Provider
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
