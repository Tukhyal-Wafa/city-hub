import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AppProvider } from "./contexts/AppContext";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { SoundProvider } from "./contexts/SoundContext";
import Layout from "./layouts/Layout";
import SplashScreen from "./pages/Auth/SplashScreen";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Home from "./pages/Home/Home";
import Explore from "./pages/Explore/Explore";
import DiscoverLahore from "./pages/Discover/DiscoverLahore";
import Services from "./pages/Services/Services";
import ServiceDetail from "./pages/Services/ServiceDetail";
import Stay from "./pages/Stay/Stay";
import HotelDetail from "./pages/Stay/HotelDetail";
import Food from "./pages/Food/Food";
import RestaurantDetail from "./pages/Food/RestaurantDetail";
import Jobs from "./pages/Jobs/Jobs";
import JobDetail from "./pages/Jobs/JobDetail";
import Bookings from "./pages/Bookings/Bookings";
import BookingDetail from "./pages/Bookings/BookingDetail";
import Emergency from "./pages/Emergency/Emergency";
import Profile from "./pages/Profile/Profile";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import ProviderDashboard from "./pages/Provider/ProviderDashboard";
import Photos from "./pages/Photos/Photos";
import "./App.css";

function RouteLoadingFallback() {
  return (
    <div className="route-loading-shell" aria-live="polite" aria-busy="true">
      <div className="route-loading-spinner" />
      <span>Loading...</span>
    </div>
  );
}

function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, currentUser, loading } = useAuth();
  if (loading) return <RouteLoadingFallback />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(currentUser?.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function AuthRoute({ children }) {
  const { isAuthenticated, currentUser, loading } = useAuth();
  const location = useLocation();

  if (loading) return <RouteLoadingFallback />;
  if (isAuthenticated) {
    if (location.pathname === "/register" && currentUser?.role === "user") {
      return children;
    }
    if (currentUser?.role === "admin") return <Navigate to="/admin" replace />;
    if (currentUser?.role === "provider")
      return <Navigate to="/provider" replace />;
    return <Navigate to="/" replace />;
  }
  return children;
}

function AppContent() {
  const { loading } = useAuth();

  if (loading) {
    return <SplashScreen onDone={() => {}} />;
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={
          <AuthRoute>
            <Login />
          </AuthRoute>
        }
      />
      <Route
        path="/register"
        element={
          <AuthRoute>
            <Register />
          </AuthRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider"
        element={
          <ProtectedRoute allowedRoles={["provider"]}>
            <ProviderDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/discover" element={<DiscoverLahore />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:id" element={<ServiceDetail />} />
                <Route path="/stay" element={<Stay />} />
                <Route path="/stay/hotel/:id" element={<HotelDetail />} />
                <Route path="/food" element={<Food />} />
                <Route path="/food/:id" element={<RestaurantDetail />} />
                <Route path="/jobs" element={<Jobs />} />
                <Route path="/jobs/:id" element={<JobDetail />} />
                <Route path="/bookings" element={<Bookings />} />
                <Route path="/bookings/:id" element={<BookingDetail />} />
                <Route path="/photos" element={<Photos />} />
                <Route path="/emergency" element={<Emergency />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <SoundProvider>
        <AppProvider>
          <Router>
            <AppContent />
          </Router>
        </AppProvider>
      </SoundProvider>
    </AuthProvider>
  );
}

export default App;
