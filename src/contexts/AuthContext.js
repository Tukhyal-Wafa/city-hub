import React, { createContext, useContext, useState, useEffect } from "react";
import { STORAGE_KEYS, USER_ROLES } from "../utils/constants";

const AuthContext = createContext();

const USERS_KEY = STORAGE_KEYS.USERS;
const SESSION_KEY = STORAGE_KEYS.SESSION;

const defaultUsers = [
  {
    id: "u1",
    name: "Ali Raza",
    email: "user@cityhub.pk",
    password: "user123",
    phone: "+92 300 1234567",
    role: USER_ROLES.USER,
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

const getUsers = () => {
  try {
    const stored = localStorage.getItem(USERS_KEY);
    if (!stored) return defaultUsers;
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed) || parsed.length === 0) return defaultUsers;
    return parsed;
  } catch {
    localStorage.removeItem(USERS_KEY); // wipe corrupted data
    return defaultUsers;
  }
};

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const getSession = () => {
  try {
    const stored = localStorage.getItem(SESSION_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const syncAuthorApproval = async (user) => {
  if (!user || user.role !== USER_ROLES.USER || !user.authorRequestId) {
    return user;
  }

  try {
    const response = await fetch(
      `/api/author-request-status?email=${encodeURIComponent(user.email)}`,
    );
    if (!response.ok) return user;
    const data = await response.json();
    if (data.status === "approved") {
      const users = getUsers();
      const updatedUsers = users.map((u) =>
        u.id === user.id
          ? { ...u, role: USER_ROLES.AUTHOR, pendingAuthor: false }
          : u,
      );
      saveUsers(updatedUsers);
      const updatedUser = {
        ...user,
        role: USER_ROLES.AUTHOR,
        pendingAuthor: false,
      };
      return updatedUser;
    }
  } catch (error) {
    console.error("Failed to sync author approval status:", error);
  }

  return user;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [splashDone, setSplashDone] = useState(false);

  // Initialize users in localStorage — always merge defaults so demo accounts always exist
  useEffect(() => {
    try {
      const stored = localStorage.getItem(USERS_KEY);
      if (!stored) {
        saveUsers(defaultUsers);
      } else {
        // Ensure default demo accounts always exist (merge without overwriting registered users)
        const existing = JSON.parse(stored);
        const existingIds = existing.map((u) => u.id);
        const missingDefaults = defaultUsers.filter(
          (d) => !existingIds.includes(d.id),
        );
        if (missingDefaults.length > 0) {
          saveUsers([...missingDefaults, ...existing]);
        }
      }
    } catch {
      saveUsers(defaultUsers);
    }
  }, []);

  // Restore session
  useEffect(() => {
    const restoreSession = async () => {
      const session = getSession();
      if (!session) return;
      const users = getUsers();
      const user = users.find((u) => u.id === session.id);
      if (!user) return;
      const syncedUser = await syncAuthorApproval(user);
      setCurrentUser(syncedUser);
    };

    restoreSession();

    // Splash screen delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  const login = (email, password) => {
    const users = getUsers();
    const user = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password,
    );
    if (!user) return { success: false, error: "Invalid email or password" };
    setCurrentUser(user);
    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: user.id }));
    syncAuthorApproval(user).then((syncedUser) => {
      if (syncedUser.role === USER_ROLES.AUTHOR) {
        setCurrentUser(syncedUser);
      }
    });
    return { success: true, user };
  };

  const register = (data) => {
    const users = getUsers();
    const exists = users.find(
      (u) => u.email.toLowerCase() === data.email.toLowerCase(),
    );
    if (exists) return { success: false, error: "Email already registered" };

    const newUser = {
      id: `u${Date.now()}`,
      name: data.name,
      email: data.email,
      password: data.password,
      phone: data.phone || "",
      role: data.role || "user",
      pendingAuthor: data.pendingAuthor || false,
      authorRequestId: data.authorRequestId || "",
      avatar:
        data.role === "provider"
          ? "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=100&q=80"
          : data.role === "admin"
            ? "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80"
            : "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
      wallet: 0,
      location: "Lahore, Pakistan",
      serviceCategory: data.serviceCategory || "",
      businessName: data.businessName || "",
      createdAt: new Date().toISOString().split("T")[0],
    };

    const updated = [...users, newUser];
    saveUsers(updated);
    setCurrentUser(newUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: newUser.id }));
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const updateUser = (updates) => {
    const users = getUsers();
    const updated = users.map((u) =>
      u.id === currentUser.id ? { ...u, ...updates } : u,
    );
    saveUsers(updated);
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: updatedUser.id }));
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loading,
        splashDone,
        setSplashDone,
        login,
        register,
        logout,
        updateUser,
        isAuthenticated: !!currentUser,
        isAdmin: currentUser?.role === "admin",
        isProvider: currentUser?.role === "provider",
        isAuthor: currentUser?.role === USER_ROLES.AUTHOR,
        isUser: currentUser?.role === "user",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
