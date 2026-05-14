import React, { useState, useEffect } from "react";
import {
  Users,
  Briefcase,
  Building2,
  Utensils,
  Package,
  LogOut,
  Shield,
  ExternalLink,
  Plus,
  Trash2,
  Edit,
  Save,
  X,
  Eye,
  EyeOff,
  Search,
  CheckCircle,
  XCircle,
  ArrowUpRight,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import {
  hotels as dH,
  services as dS,
  restaurants as dR,
  jobs as dJ,
} from "../../data/lahoreData";
import "./AdminDashboard.css";

const USERS_KEY = "cityhub_users";
const load = (k, fb) => {
  try {
    const d = localStorage.getItem(k);
    return d ? JSON.parse(d) : fb;
  } catch {
    return fb;
  }
};
const save = (k, d) => {
  try {
    localStorage.setItem(k, JSON.stringify(d));
  } catch {}
};

// ── Modal ──────────────────────────────────────────────────────
function Modal({ title, onClose, children }) {
  return (
    <div className="admin-modal-overlay" onClick={onClose}>
      <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header">
          <h3>{title}</h3>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ── Form Modal ─────────────────────────────────────────────────
function FormModal({ title, fields, values, onChange, onSave, onClose }) {
  return (
    <Modal title={title} onClose={onClose}>
      <div className="admin-modal-body">
        <div className="admin-form-grid">
          {fields.map((f) => (
            <div
              key={f.key}
              className={"admin-form-field" + (f.full ? " full-width" : "")}
            >
              <label>{f.label}</label>
              {f.type === "select" ? (
                <select
                  value={values[f.key] || ""}
                  onChange={(e) => onChange(f.key, e.target.value)}
                >
                  <option value="">Select...</option>
                  {f.options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : f.type === "checkbox" ? (
                <input
                  type="checkbox"
                  checked={!!values[f.key]}
                  onChange={(e) => onChange(f.key, e.target.checked)}
                  style={{ width: 18, height: 18, marginTop: 8 }}
                />
              ) : (
                <input
                  type={f.type || "text"}
                  placeholder={f.placeholder || ""}
                  value={values[f.key] || ""}
                  onChange={(e) => onChange(f.key, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="admin-modal-footer">
        <button className="modal-cancel-btn" onClick={onClose}>
          Cancel
        </button>
        <button className="modal-save-btn" onClick={onSave}>
          <Save size={14} /> Save
        </button>
      </div>
    </Modal>
  );
}

// ── Confirm Modal ──────────────────────────────────────────────
function ConfirmModal({ msg, onConfirm, onClose }) {
  return (
    <Modal title="Confirm Delete" onClose={onClose}>
      <div className="admin-modal-body">
        <p style={{ margin: 0 }}>{msg}</p>
      </div>
      <div className="admin-modal-footer">
        <button className="modal-cancel-btn" onClick={onClose}>
          Cancel
        </button>
        <button className="modal-delete-btn" onClick={onConfirm}>
          <Trash2 size={14} /> Delete
        </button>
      </div>
    </Modal>
  );
}

// ── Users Tab ──────────────────────────────────────────────────
function UsersTab({ myId }) {
  const [users, setUsers] = useState(() => load(USERS_KEY, []));
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({});
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const persist = (u) => {
    setUsers(u);
    save(USERS_KEY, u);
  };
  const cycleRole = (target) => {
    const nextRole =
      target.role === "user"
        ? "author"
        : target.role === "author"
          ? "provider"
          : target.role === "provider"
            ? "admin"
            : "user";
    persist(
      users.map((u) => (u.id === target.id ? { ...u, role: nextRole } : u)),
    );
  };

  const filtered = users.filter(
    (u) =>
      !q ||
      u.name?.toLowerCase().includes(q.toLowerCase()) ||
      u.email?.toLowerCase().includes(q.toLowerCase()) ||
      u.role?.toLowerCase().includes(q.toLowerCase()),
  );

  const userFields = [
    { key: "name", label: "Full Name", required: true },
    { key: "email", label: "Email", type: "email", required: true },
    { key: "phone", label: "Phone", placeholder: "+92 300 0000000" },
    { key: "password", label: "Password", type: "password" },
    {
      key: "role",
      label: "Role",
      type: "select",
      options: ["user", "author", "provider", "admin"],
    },
  ];

  return (
    <div className="admin-table-section">
      <div className="table-header">
        <h3>Users ({filtered.length})</h3>
        <div className="table-header-actions">
          <div style={{ position: "relative" }}>
            <Search
              size={14}
              style={{
                position: "absolute",
                left: 10,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#606070",
              }}
            />
            <input
              className="admin-search-input"
              style={{ paddingLeft: 32 }}
              placeholder="Search users..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <button
            className="admin-add-btn"
            onClick={() => {
              setForm({ role: "user" });
              setAdding(true);
            }}
          >
            <Plus size={14} /> Add User
          </button>
        </div>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr
                key={u.id}
                style={
                  u.suspended ? { opacity: 0.55, background: "#fff5f5" } : {}
                }
              >
                <td>
                  <div className="table-user">
                    <img src={u.avatar} alt={u.name} />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>
                        {u.name}
                      </div>
                      {u.businessName && (
                        <div style={{ fontSize: 11, color: "#A0A0B0" }}>
                          {u.businessName}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td style={{ fontSize: 13 }}>{u.email}</td>
                <td>
                  {u.phone ? (
                    <a
                      href={"tel:" + u.phone}
                      style={{
                        color: "#D4AF37",
                        textDecoration: "none",
                        fontSize: 13,
                      }}
                    >
                      {u.phone}
                    </a>
                  ) : (
                    "—"
                  )}
                </td>
                <td>
                  <span className={"role-tag role-" + u.role}>{u.role}</span>
                </td>
                <td style={{ fontSize: 12, color: "#A0A0B0" }}>
                  {u.createdAt}
                </td>
                <td>
                  <span
                    className={
                      u.suspended ? "status-suspended" : "status-active"
                    }
                  >
                    {u.suspended ? "Suspended" : "Active"}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    <button
                      className="action-btn edit"
                      title="Edit"
                      onClick={() => {
                        setForm({ ...u });
                        setEditing(u);
                      }}
                    >
                      <Edit size={13} />
                    </button>
                    <button
                      className="action-btn role-action"
                      title="Cycle role"
                      onClick={() => cycleRole(u)}
                    >
                      <ArrowUpRight size={13} />
                    </button>
                    <button
                      className={
                        "action-btn " + (u.suspended ? "activate" : "suspend")
                      }
                      onClick={() =>
                        persist(
                          users.map((x) =>
                            x.id === u.id
                              ? { ...x, suspended: !x.suspended }
                              : x,
                          ),
                        )
                      }
                    >
                      {u.suspended ? <Eye size={13} /> : <EyeOff size={13} />}
                    </button>
                    {u.id !== myId && (
                      <button
                        className="action-btn delete"
                        onClick={() => setDeleting(u)}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {adding && (
        <FormModal
          title="Add User"
          fields={userFields}
          values={form}
          onChange={set}
          onSave={() => {
            if (!form.name || !form.email) {
              alert("Name and email required");
              return;
            }
            if (users.find((u) => u.email === form.email)) {
              alert("Email exists");
              return;
            }
            persist([
              ...users,
              {
                id: "u" + Date.now(),
                ...form,
                avatar:
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
                wallet: 0,
                location: "Lahore, Pakistan",
                createdAt: new Date().toISOString().split("T")[0],
              },
            ]);
            setAdding(false);
            setForm({});
          }}
          onClose={() => {
            setAdding(false);
            setForm({});
          }}
        />
      )}
      {editing && (
        <FormModal
          title={"Edit: " + editing.name}
          fields={userFields}
          values={form}
          onChange={set}
          onSave={() => {
            persist(
              users.map((u) => (u.id === editing.id ? { ...u, ...form } : u)),
            );
            setEditing(null);
            setForm({});
          }}
          onClose={() => {
            setEditing(null);
            setForm({});
          }}
        />
      )}
      {deleting && (
        <ConfirmModal
          msg={"Delete " + deleting.name + "?"}
          onConfirm={() => {
            persist(users.filter((u) => u.id !== deleting.id));
            setDeleting(null);
          }}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}

// ── Generic CRUD Tab ───────────────────────────────────────────
function CrudTab({ title, storageKey, defaultData, columns, fields, newItem }) {
  const [items, setItems] = useState(() => load(storageKey, defaultData));
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({});
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const persist = (d) => {
    setItems(d);
    save(storageKey, d);
  };
  const filtered = items.filter(
    (i) =>
      !q ||
      Object.values(i).some((v) =>
        String(v).toLowerCase().includes(q.toLowerCase()),
      ),
  );

  return (
    <div className="admin-table-section">
      <div className="table-header">
        <h3>
          {title} ({filtered.length})
        </h3>
        <div className="table-header-actions">
          <div style={{ position: "relative" }}>
            <Search
              size={14}
              style={{
                position: "absolute",
                left: 10,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#606070",
              }}
            />
            <input
              className="admin-search-input"
              style={{ paddingLeft: 32 }}
              placeholder={"Search " + title.toLowerCase() + "..."}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <button
            className="admin-add-btn"
            onClick={() => {
              setForm({ ...newItem });
              setAdding(true);
            }}
          >
            <Plus size={14} /> Add
          </button>
        </div>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key}>{c.label}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                {columns.map((c) => (
                  <td key={c.key} style={{ fontSize: 13 }}>
                    {c.render ? c.render(item) : (item[c.key] ?? "—")}
                  </td>
                ))}
                <td>
                  <div className="table-actions">
                    <button
                      className="action-btn edit"
                      onClick={() => {
                        setForm({ ...item });
                        setEditing(item);
                      }}
                    >
                      <Edit size={13} />
                    </button>
                    <button
                      className="action-btn delete"
                      onClick={() => setDeleting(item)}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {adding && (
        <FormModal
          title={"Add " + title.replace(/s$/, "")}
          fields={fields}
          values={form}
          onChange={set}
          onSave={() => {
            const req = fields.filter((f) => f.required);
            for (const f of req) {
              if (!form[f.key]) {
                alert(f.label + " required");
                return;
              }
            }
            persist([...items, { id: Date.now(), ...newItem, ...form }]);
            setAdding(false);
            setForm({});
          }}
          onClose={() => {
            setAdding(false);
            setForm({});
          }}
        />
      )}
      {editing && (
        <FormModal
          title={"Edit: " + (editing.name || editing.title || "")}
          fields={fields}
          values={form}
          onChange={set}
          onSave={() => {
            persist(
              items.map((i) => (i.id === editing.id ? { ...i, ...form } : i)),
            );
            setEditing(null);
            setForm({});
          }}
          onClose={() => {
            setEditing(null);
            setForm({});
          }}
        />
      )}
      {deleting && (
        <ConfirmModal
          msg={
            "Delete " + (deleting.name || deleting.title || "this item") + "?"
          }
          onConfirm={() => {
            persist(items.filter((i) => i.id !== deleting.id));
            setDeleting(null);
          }}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}

// ── Column & Field definitions ─────────────────────────────────
const hotelCols = [
  {
    key: "name",
    label: "Hotel",
    render: (h) => (
      <div className="table-user">
        <img
          src={h.image}
          alt={h.name}
          style={{ width: 36, height: 36, borderRadius: 8, objectFit: "cover" }}
        />
        <span style={{ fontWeight: 600 }}>{h.name}</span>
      </div>
    ),
  },
  { key: "area", label: "Area" },
  {
    key: "phone",
    label: "Phone",
    render: (h) =>
      h.phone ? (
        <a
          href={"tel:" + h.phone}
          style={{ color: "#D4AF37", textDecoration: "none" }}
        >
          {h.phone}
        </a>
      ) : (
        "—"
      ),
  },
  {
    key: "rating",
    label: "Rating",
    render: (h) => (h.rating ? "⭐ " + h.rating : "—"),
  },
  {
    key: "price",
    label: "Price/Night",
    render: (h) => (h.price ? "PKR " + Number(h.price).toLocaleString() : "—"),
  },
  {
    key: "bookingUrl",
    label: "Book",
    render: (h) =>
      h.bookingUrl ? (
        <a
          href={h.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#D4AF37" }}
        >
          <ExternalLink size={14} />
        </a>
      ) : (
        "—"
      ),
  },
];
const hotelFields = [
  { key: "name", label: "Hotel Name", required: true },
  {
    key: "category",
    label: "Category",
    type: "select",
    options: [
      "Luxury Hotel",
      "Business Hotel",
      "Heritage Hotel",
      "Budget Hotel",
    ],
  },
  { key: "location", label: "Address", required: true },
  {
    key: "area",
    label: "Area",
    type: "select",
    options: [
      "Mall Road",
      "Gulberg",
      "DHA",
      "Johar Town",
      "Bahria Town",
      "Cantt",
      "Model Town",
      "Egerton Road",
    ],
  },
  { key: "price", label: "Price/Night (PKR)", type: "number", required: true },
  { key: "phone", label: "Phone" },
  { key: "website", label: "Website URL" },
  { key: "bookingUrl", label: "Booking URL" },
  { key: "rating", label: "Rating", type: "number" },
  { key: "image", label: "Image URL", full: true },
  { key: "description", label: "Description", full: true },
];

const serviceCols = [
  {
    key: "name",
    label: "Provider",
    render: (s) => (
      <div className="table-user">
        <img
          src={s.image}
          alt={s.name}
          style={{ width: 36, height: 36, borderRadius: 8, objectFit: "cover" }}
        />
        <span style={{ fontWeight: 600 }}>{s.name}</span>
      </div>
    ),
  },
  {
    key: "category",
    label: "Category",
    render: (s) => <span className="role-tag role-provider">{s.category}</span>,
  },
  {
    key: "phone",
    label: "Phone",
    render: (s) =>
      s.phone ? (
        <a
          href={"tel:" + s.phone}
          style={{ color: "#D4AF37", textDecoration: "none" }}
        >
          {s.phone}
        </a>
      ) : (
        "—"
      ),
  },
  {
    key: "rating",
    label: "Rating",
    render: (s) => (s.rating ? "⭐ " + s.rating : "—"),
  },
  { key: "price", label: "Price" },
  {
    key: "verified",
    label: "Verified",
    render: (s) =>
      s.verified ? (
        <CheckCircle size={16} color="#22c55e" />
      ) : (
        <XCircle size={16} color="#EF4444" />
      ),
  },
];
const serviceFields = [
  { key: "name", label: "Provider Name", required: true },
  {
    key: "category",
    label: "Category",
    type: "select",
    options: [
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
    ],
  },
  { key: "location", label: "Location", required: true },
  {
    key: "area",
    label: "Area",
    type: "select",
    options: [
      "DHA",
      "Gulberg",
      "Johar Town",
      "Model Town",
      "Bahria Town",
      "Cantt",
      "All Areas",
    ],
  },
  { key: "price", label: "Price Range", placeholder: "e.g. PKR 500-2,000" },
  { key: "phone", label: "Phone" },
  { key: "website", label: "Website URL" },
  { key: "bookingUrl", label: "Booking URL" },
  { key: "rating", label: "Rating", type: "number" },
  { key: "verified", label: "Verified", type: "checkbox" },
  { key: "image", label: "Image URL", full: true },
  { key: "about", label: "About", full: true },
];

const restaurantCols = [
  {
    key: "name",
    label: "Restaurant",
    render: (r) => (
      <div className="table-user">
        <img
          src={r.image}
          alt={r.name}
          style={{ width: 36, height: 36, borderRadius: 8, objectFit: "cover" }}
        />
        <span style={{ fontWeight: 600 }}>{r.name}</span>
      </div>
    ),
  },
  {
    key: "category",
    label: "Cuisine",
    render: (r) => <span className="role-tag role-user">{r.category}</span>,
  },
  { key: "area", label: "Area" },
  {
    key: "phone",
    label: "Phone",
    render: (r) =>
      r.phone ? (
        <a
          href={"tel:" + r.phone}
          style={{ color: "#D4AF37", textDecoration: "none" }}
        >
          {r.phone}
        </a>
      ) : (
        "—"
      ),
  },
  {
    key: "rating",
    label: "Rating",
    render: (r) => (r.rating ? "⭐ " + r.rating : "—"),
  },
  {
    key: "bookingUrl",
    label: "Order",
    render: (r) =>
      r.bookingUrl ? (
        <a
          href={r.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#D4AF37" }}
        >
          <ExternalLink size={14} />
        </a>
      ) : (
        "—"
      ),
  },
];
const restaurantFields = [
  { key: "name", label: "Restaurant Name", required: true },
  {
    key: "category",
    label: "Cuisine",
    type: "select",
    options: [
      "Pakistani",
      "Mughlai",
      "Continental",
      "Chinese",
      "Fast Food",
      "BBQ",
      "Seafood",
      "Italian",
      "Other",
    ],
  },
  { key: "location", label: "Address", required: true },
  {
    key: "area",
    label: "Area",
    type: "select",
    options: [
      "Gulberg",
      "DHA",
      "Johar Town",
      "Model Town",
      "Bahria Town",
      "Cantt",
      "Lakshmi Chowk",
      "MM Alam Road",
      "Other",
    ],
  },
  {
    key: "priceRange",
    label: "Price Range",
    placeholder: "e.g. PKR 500-1,500/person",
  },
  { key: "phone", label: "Phone" },
  { key: "website", label: "Website URL" },
  { key: "bookingUrl", label: "Order URL" },
  { key: "openTime", label: "Opening Hours", placeholder: "e.g. 12PM - 12AM" },
  { key: "rating", label: "Rating", type: "number" },
  { key: "image", label: "Image URL", full: true },
  { key: "description", label: "Description", full: true },
];

const jobCols = [
  {
    key: "title",
    label: "Job Title",
    render: (j) => <span style={{ fontWeight: 600 }}>{j.title}</span>,
  },
  { key: "company", label: "Company" },
  {
    key: "type",
    label: "Type",
    render: (j) => (
      <span
        className={
          "role-tag role-" + (j.type || "").toLowerCase().replace(/[^a-z]/g, "")
        }
      >
        {j.type}
      </span>
    ),
  },
  {
    key: "salary",
    label: "Salary",
    render: (j) => (
      <span style={{ color: "#D4AF37", fontWeight: 600 }}>{j.salary}</span>
    ),
  },
  { key: "area", label: "Area" },
  {
    key: "applyUrl",
    label: "Apply",
    render: (j) =>
      j.applyUrl ? (
        <a
          href={j.applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#D4AF37" }}
        >
          <ExternalLink size={14} />
        </a>
      ) : (
        "—"
      ),
  },
];
const jobFields = [
  { key: "title", label: "Job Title", required: true },
  { key: "company", label: "Company", required: true },
  {
    key: "type",
    label: "Type",
    type: "select",
    options: ["Full-time", "Part-time", "Freelance", "Contract", "Internship"],
  },
  {
    key: "category",
    label: "Category",
    type: "select",
    options: [
      "IT",
      "Sales",
      "Design",
      "Education",
      "Delivery",
      "Finance",
      "Marketing",
      "Engineering",
      "Healthcare",
      "Other",
    ],
  },
  {
    key: "salary",
    label: "Salary",
    placeholder: "e.g. PKR 40,000-60,000/month",
  },
  { key: "location", label: "Location", placeholder: "e.g. Gulberg, Lahore" },
  {
    key: "area",
    label: "Area",
    type: "select",
    options: [
      "DHA",
      "Gulberg",
      "Johar Town",
      "Model Town",
      "Bahria Town",
      "Cantt",
      "Lahore",
      "Remote",
    ],
  },
  { key: "applyUrl", label: "Apply URL", placeholder: "https://..." },
  { key: "posted", label: "Posted", placeholder: "e.g. 2 days ago" },
  { key: "description", label: "Description", full: true },
];

// ── Main Component ─────────────────────────────────────────────
export default function AdminDashboard() {
  const { currentUser, logout, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState("Overview");
  const [profileEditOpen, setProfileEditOpen] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: currentUser?.phone || "",
    avatar: currentUser?.avatar || "",
    password: "",
  });

  useEffect(() => {
    setProfileForm({
      name: currentUser?.name || "",
      email: currentUser?.email || "",
      phone: currentUser?.phone || "",
      avatar: currentUser?.avatar || "",
      password: "",
    });
  }, [currentUser]);

  const handleSaveAdminProfile = () => {
    const updates = {
      name: profileForm.name,
      email: profileForm.email,
      phone: profileForm.phone,
      avatar: profileForm.avatar,
    };
    if (profileForm.password) {
      updates.password = profileForm.password;
    }
    updateUser(updates);
    setProfileEditOpen(false);
  };

  const adminProfileFields = [
    { key: "name", label: "Full Name", required: true },
    { key: "email", label: "Email", type: "email", required: true },
    { key: "phone", label: "Phone" },
    { key: "avatar", label: "Avatar URL", placeholder: "https://..." },
    { key: "password", label: "Password", type: "password" },
  ];

  const users = load(USERS_KEY, []);

  const stats = [
    { label: "Users", value: users.length, icon: Users, color: "#D4AF37" },
    {
      label: "Hotels",
      value: load("cityhub_admin_hotels", dH).length,
      icon: Building2,
      color: "#22c55e",
    },
    {
      label: "Services",
      value: load("cityhub_admin_services", dS).length,
      icon: Briefcase,
      color: "#60a5fa",
    },
    {
      label: "Restaurants",
      value: load("cityhub_admin_restaurants", dR).length,
      icon: Utensils,
      color: "#f472b6",
    },
    {
      label: "Jobs",
      value: load("cityhub_admin_jobs", dJ).length,
      icon: Package,
      color: "#a78bfa",
    },
    {
      label: "Providers",
      value: users.filter((u) => u.role === "provider").length,
      icon: Shield,
      color: "#fb923c",
    },
  ];

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div className="admin-header-left">
          <div className="admin-logo">
            <Shield size={22} color="#D4AF37" />
          </div>
          <div>
            <div className="admin-title">CityHub Admin Panel</div>
            <div className="admin-sub">
              Full CRUD · Add · Edit · Delete · Manage
            </div>
          </div>
        </div>
        <div className="admin-header-right">
          <div className="admin-user">
            <img src={currentUser?.avatar} alt={currentUser?.name} />
            <div>
              <div className="admin-user-name">{currentUser?.name}</div>
              <div className="admin-user-role">⚙️ Administrator</div>
            </div>
          </div>
          <button
            className="admin-edit-profile-btn"
            onClick={() => setProfileEditOpen(true)}
          >
            <Edit size={14} /> Edit Profile
          </button>
          <button className="admin-logout-btn" onClick={logout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>

      {profileEditOpen && (
        <FormModal
          title="Edit Admin Profile"
          fields={adminProfileFields}
          values={profileForm}
          onChange={(key, value) =>
            setProfileForm((prev) => ({ ...prev, [key]: value }))
          }
          onSave={handleSaveAdminProfile}
          onClose={() => setProfileEditOpen(false)}
        />
      )}

      <div className="admin-tabs">
        {["Overview", "Users", "Hotels", "Services", "Restaurants", "Jobs"].map(
          (tab) => (
            <button
              key={tab}
              className={"admin-tab " + (activeTab === tab ? "active" : "")}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
              {tab === "Users" && (
                <span className="tab-badge">{users.length}</span>
              )}
            </button>
          ),
        )}
      </div>

      <div className="admin-content">
        <div key={activeTab} className="admin-content-panel">
          {activeTab === "Overview" && (
            <div className="admin-overview">
              <div className="admin-stats-grid">
                {stats.map((s, i) => (
                  <div key={i} className="admin-stat-card">
                    <div
                      className="stat-icon"
                      style={{ background: s.color + "18" }}
                    >
                      <s.icon size={22} color={s.color} />
                    </div>
                    <div className="stat-info">
                      <div className="stat-value" style={{ color: s.color }}>
                        {s.value}
                      </div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="admin-summary-grid">
                <div className="admin-summary-card">
                  <h3>Quick Actions</h3>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 8 }}
                  >
                    {[
                      ["Add Hotel", "Hotels", "🏨"],
                      ["Add Service", "Services", "🔧"],
                      ["Add Restaurant", "Restaurants", "🍔"],
                      ["Add Job", "Jobs", "💼"],
                      ["Manage Users", "Users", "👥"],
                    ].map(([label, tab, icon]) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          padding: "10px 14px",
                          background: "rgba(252,163,17,0.08)",
                          border: "1px solid rgba(252,163,17,0.2)",
                          borderRadius: 10,
                          cursor: "pointer",
                          fontSize: 13,
                          fontWeight: 600,
                          color: "#F0F0F5",
                        }}
                      >
                        <span style={{ fontSize: 20 }}>{icon}</span>
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="admin-summary-card">
                  <h3>Quick Links</h3>
                  <div className="admin-quick-links">
                    {[
                      [
                        "Rozee.pk Jobs",
                        "https://www.rozee.pk/job/search/l-lahore",
                        "💼",
                      ],
                      [
                        "Foodpanda Lahore",
                        "https://www.foodpanda.pk/city/lahore",
                        "🍔",
                      ],
                      [
                        "Booking.com Hotels",
                        "https://www.booking.com/city/pk/lahore.html",
                        "🏨",
                      ],
                      ["Karsaaz Services", "https://karsaaz.app", "🔧"],
                      ["Rescue 1122", "https://www.rescue.gov.pk", "🚑"],
                      ["Lahore Police", "https://lahorepolice.gop.pk", "👮"],
                    ].map(([label, url, icon], i) => (
                      <a
                        key={i}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="admin-quick-link"
                      >
                        <span>{icon}</span>
                        <span>{label}</span>
                        <ExternalLink size={12} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === "Users" && <UsersTab myId={currentUser?.id} />}
          {activeTab === "Hotels" && (
            <CrudTab
              title="Hotels"
              storageKey="cityhub_admin_hotels"
              defaultData={dH}
              columns={hotelCols}
              fields={hotelFields}
              newItem={{ rating: 4.5, reviews: 0 }}
            />
          )}
          {activeTab === "Services" && (
            <CrudTab
              title="Services"
              storageKey="cityhub_admin_services"
              defaultData={dS}
              columns={serviceCols}
              fields={serviceFields}
              newItem={{ rating: 4.5, reviews: 0, verified: false }}
            />
          )}
          {activeTab === "Restaurants" && (
            <CrudTab
              title="Restaurants"
              storageKey="cityhub_admin_restaurants"
              defaultData={dR}
              columns={restaurantCols}
              fields={restaurantFields}
              newItem={{ rating: 4.5, reviews: 0 }}
            />
          )}
          {activeTab === "Jobs" && (
            <CrudTab
              title="Jobs"
              storageKey="cityhub_admin_jobs"
              defaultData={dJ}
              columns={jobCols}
              fields={jobFields}
              newItem={{ type: "Full-time", posted: "Just now" }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
