import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  Home as HomeIcon,
  Utensils,
  Wrench,
  Briefcase,
  Car,
  Star,
  MapPin,
  ChevronRight,
  TrendingUp,
  Users,
  Shield,
  Droplets,
  Wind,
  Thermometer,
  RefreshCw,
  Newspaper,
  Calendar,
  ExternalLink,
  Camera,
} from "lucide-react";
import { trendingItems } from "../../data/lahoreData";
import { useApp } from "../../contexts/AppContext";
import useInView from "../../hooks/useInView";
import useCounter from "../../hooks/useCounter";
import useLahoreWeather from "../../hooks/useLahoreWeather";
import useLahoreNews from "../../hooks/useLahoreNews";
import "./Home.css";

const quickAccess = [
  {
    label: "Hotels",
    sub: "Find Stays",
    icon: Building2,
    color: "rgba(252,163,17,0.12)",
    iconColor: "#D4AF37",
    path: "/stay",
  },
  {
    label: "Rentals",
    sub: "Find Homes",
    icon: HomeIcon,
    color: "rgba(96,165,250,0.12)",
    iconColor: "#60a5fa",
    path: "/stay?tab=rentals",
  },
  {
    label: "Food",
    sub: "Restaurants",
    icon: Utensils,
    color: "rgba(34,197,94,0.12)",
    iconColor: "#22c55e",
    path: "/food",
  },
  {
    label: "Services",
    sub: "Book Now",
    icon: Wrench,
    color: "rgba(244,114,182,0.12)",
    iconColor: "#f472b6",
    path: "/services",
  },
  {
    label: "Jobs",
    sub: "Find Jobs",
    icon: Briefcase,
    color: "rgba(167,139,250,0.12)",
    iconColor: "#a78bfa",
    path: "/jobs",
  },
  {
    label: "Photo Wall",
    sub: "Share your capture",
    icon: Camera,
    color: "rgba(192,132,252,0.12)",
    iconColor: "#8b5cf6",
    path: "/photos",
  },
  {
    label: "Car Rentals",
    sub: "Book Cars",
    icon: Car,
    color: "rgba(251,146,60,0.12)",
    iconColor: "#fb923c",
    path: "/stay?tab=cars",
  },
];

const topCategories = [
  { label: "Hotels", count: "120+", icon: "🏨", path: "/stay" },
  { label: "Services", count: "200+", icon: "🔧", path: "/services" },
  { label: "Food", count: "800+", icon: "🍔", path: "/food" },
  { label: "Jobs", count: "300+", icon: "💼", path: "/jobs" },
  { label: "Events", count: "50+", icon: "🎉", path: "/explore" },
  { label: "More", count: "All", icon: "⋯", path: "/explore" },
];

const statsData = [
  {
    label: "Happy Users",
    target: 12400,
    suffix: "+",
    icon: Users,
    color: "#D4AF37",
  },
  {
    label: "Services Listed",
    target: 200,
    suffix: "+",
    icon: Wrench,
    color: "#22c55e",
  },
  {
    label: "Hotels & Stays",
    target: 120,
    suffix: "+",
    icon: Building2,
    color: "#60a5fa",
  },
  {
    label: "Jobs Posted",
    target: 300,
    suffix: "+",
    icon: Briefcase,
    color: "#f472b6",
  },
];

const marqueeItems = [
  "🏨 Pearl Continental Hotel",
  "🔧 Karsaaz Services",
  "🍔 Butt Karahi",
  "💼 Rozee.pk Jobs",
  "🚗 Toyota Corolla Rental",
  "🏥 Services Hospital",
  "🧹 Eshal Home Services",
  "🎉 Events in Lahore",
  "🚿 The Handyman",
  "❄️ AC Repair",
  "🍽️ Salt n Pepper Village",
  "🚑 Rescue 1122",
];

function StatCard({ stat, index }) {
  const [ref, inView] = useInView();
  const count = useCounter(stat.target, 1800, inView);
  return (
    <div
      ref={ref}
      className={`stat-card reveal delay-${index + 1} ${inView ? "visible" : ""}`}
    >
      <div className="stat-card-icon" style={{ background: `${stat.color}18` }}>
        <stat.icon size={20} color={stat.color} />
      </div>
      <div className="stat-card-value">
        {count.toLocaleString()}
        {stat.suffix}
      </div>
      <div className="stat-card-label">{stat.label}</div>
    </div>
  );
}

// Real-time weather widget
function WeatherWidget() {
  const { weather, aqi, loading } = useLahoreWeather();
  const [localTime, setLocalTime] = React.useState(new Date());

  React.useEffect(() => {
    const interval = setInterval(() => setLocalTime(new Date()), 1000 * 30);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="weather-card">
        <div className="weather-loading">
          <RefreshCw size={16} className="spin" />
          <span>Loading weather...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="weather-card">
      <div className="weather-header">
        <div className="weather-location">
          <MapPin size={13} color="#D4AF37" />
          <span>Lahore, Pakistan</span>
        </div>
        <div className="weather-updated">
          {localTime.toLocaleTimeString("en-PK", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>

      <div className="weather-main">
        <div className="weather-temp-block">
          <span className="weather-emoji">{weather?.emoji}</span>
          <div>
            <div className="weather-temp">{weather?.temp}°C</div>
            <div className="weather-condition">{weather?.label}</div>
          </div>
        </div>
        <div className="weather-details">
          <div className="weather-detail-item">
            <Thermometer size={13} color="#D4AF37" />
            <span>Feels {weather?.feelsLike}°C</span>
          </div>
          <div className="weather-detail-item">
            <Droplets size={13} color="#60a5fa" />
            <span>{weather?.humidity}% Humidity</span>
          </div>
          <div className="weather-detail-item">
            <Wind size={13} color="#22c55e" />
            <span>{weather?.wind} km/h Wind</span>
          </div>
        </div>
      </div>

      {aqi && (
        <div className="aqi-bar">
          <div className="aqi-label">
            <span>Air Quality</span>
            <span
              className="aqi-badge"
              style={{ background: `${aqi.color}20`, color: aqi.color }}
            >
              {aqi.label} · AQI {aqi.value}
            </span>
          </div>
          <div className="aqi-track">
            <div
              className="aqi-fill"
              style={{
                width: `${Math.min((aqi.value / 100) * 100, 100)}%`,
                background: aqi.color,
              }}
            />
          </div>
          <div className="aqi-sub">
            PM2.5: {aqi.pm25} µg/m³ · PM10: {aqi.pm10} µg/m³
          </div>
        </div>
      )}
    </div>
  );
}

// Live news feed
function NewsWidget({ news, loading }) {
  if (loading) {
    return (
      <div className="news-widget">
        <div className="widget-header">
          <Newspaper size={16} color="#D4AF37" />
          <span>Latest News</span>
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="news-skeleton">
            <div
              className="skeleton"
              style={{ height: 12, width: "80%", marginBottom: 6 }}
            />
            <div className="skeleton" style={{ height: 10, width: "50%" }} />
          </div>
        ))}
      </div>
    );
  }

  if (!news.length) return null;

  return (
    <div className="news-widget">
      <div className="widget-header">
        <Newspaper size={15} color="#D4AF37" />
        <span>Latest News</span>
        <a
          href="https://www.dawn.com"
          target="_blank"
          rel="noopener noreferrer"
          className="widget-source"
        >
          Dawn News <ExternalLink size={11} />
        </a>
      </div>
      <div className="news-list">
        {news.slice(0, 5).map((item, i) => (
          <a
            key={item.id}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="news-item"
          >
            <div className="news-dot" />
            <div className="news-content">
              <div className="news-title">{item.title}</div>
              <div className="news-meta">
                <span className="news-source">{item.source}</span>
                <span className="news-time">
                  {item.pubDate
                    ? new Date(item.pubDate).toLocaleDateString("en-PK", {
                        month: "short",
                        day: "numeric",
                      })
                    : ""}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

// Upcoming events
function EventsWidget({ events }) {
  return (
    <div className="events-widget">
      <div className="widget-header">
        <Calendar size={15} color="#D4AF37" />
        <span>Upcoming Events</span>
      </div>
      <div className="events-list">
        {events.map((event) => (
          <a
            key={event.id}
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
            className="event-item"
          >
            <div className="event-cat">{event.category}</div>
            <div className="event-info">
              <div className="event-title">{event.title}</div>
              <div className="event-meta">
                <span>📅 {event.date}</span>
                <span>📍 {event.venue}</span>
              </div>
            </div>
            <ExternalLink size={13} color="#D4AF37" />
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { recentlyViewed } = useApp();
  const { news, events, loading: newsLoading } = useLahoreNews();
  const [heroRef, heroInView] = useInView();
  const [quickRef, quickInView] = useInView();
  const [trendRef, trendInView] = useInView();
  const [catRef, catInView] = useInView();
  const [mapRef, mapInView] = useInView();

  const recentDisplay =
    recentlyViewed.length > 0
      ? recentlyViewed.slice(0, 3)
      : [
          {
            name: "Pearl Continental Hotel",
            type: "Hotel",
            price: "PKR 22,000/night",
            image:
              "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=100",
          },
          {
            name: "Karsaaz Electrician",
            type: "Service",
            price: "PKR 500 onwards",
            image:
              "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=100",
          },
          {
            name: "Salt'n Pepper Village",
            type: "Restaurant",
            price: "PKR 1,500/person",
            image:
              "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=100",
          },
        ];

  return (
    <div className="home-page">
      <div className="home-main">
        {/* ── Hero ── */}
        <div
          ref={heroRef}
          className={`hero-banner reveal ${heroInView ? "visible" : ""}`}
        >
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="hero-dot" />
              <span>Live in Lahore, Pakistan</span>
            </div>
            <h1>
              Welcome to{" "}
              <span className="hero-highlight shimmer-text">
                CityHub Lahore
              </span>
            </h1>
            <p>Everything you need. All in one place.</p>
            <div className="hero-cta-row">
              <button
                className="hero-cta-primary ripple-btn"
                onClick={() => navigate("/explore")}
              >
                Explore Now <ChevronRight size={16} />
              </button>
              <button
                className="hero-cta-secondary"
                onClick={() => navigate("/services")}
              >
                Book a Service
              </button>
            </div>
          </div>
          <div className="hero-image img-zoom">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
              alt="Lahore"
            />
            <div className="hero-overlay" />
            <div className="hero-badge pulse-ring">
              <MapPin size={13} />
              <span>Lahore, Pakistan</span>
            </div>
            <div className="hero-float-card hfc-1">
              <Star size={13} fill="#D4AF37" color="#D4AF37" />
              <span>4.8 Rated City</span>
            </div>
            <div className="hero-float-card hfc-2">
              <Shield size={13} color="#22c55e" />
              <span>Verified Providers</span>
            </div>
          </div>
        </div>

        {/* ── Marquee ── */}
        <div className="marquee-bar">
          <span className="marquee-label">🔥 Trending:</span>
          <div className="marquee-overflow">
            <div className="marquee-track">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span
                  key={i}
                  className="marquee-item"
                  onClick={() => navigate("/explore")}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Real-time Weather ── */}
        <WeatherWidget />

        {/* ── Stats ── */}
        <div className="stats-row">
          {statsData.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* ── Emergency Help — full width in main column ── */}
        <section className="section" style={{ padding: 0, overflow: "hidden" }}>
          <div className="emergency-card">
            <div className="emergency-header">
              <div className="emg-header-text">
                <div className="emergency-title">
                  🚨 Emergency
                  <span>
                    <br></br>
                  </span>{" "}
                  Help
                </div>
                <div className="emergency-sub">
                  Tap any contact to call instantly ·
                  <span>
                    <br></br>
                  </span>{" "}
                  Available 24/7 in Lahore
                </div>
              </div>
            </div>

            <div className="emergency-grid">
              <a href="tel:1122" className="emergency-btn">
                <span className="emg-icon">🚑</span>
                <div className="emg-text">
                  <span className="emg-label">Rescue Ambulance</span>
                  <span className="emg-num">1122 · Free · 24/7</span>
                </div>
                <span className="emg-action">Call</span>
              </a>

              <a href="tel:15" className="emergency-btn">
                <span className="emg-icon">👮</span>
                <div className="emg-text">
                  <span className="emg-label">Police Emergency</span>
                  <span className="emg-num">15 · Punjab Police</span>
                </div>
                <span className="emg-action blue">Call</span>
              </a>

              <a href="tel:115" className="emergency-btn">
                <span className="emg-icon">🏥</span>
                <div className="emg-text">
                  <span className="emg-label">Edhi Ambulance</span>
                  <span className="emg-num">115 · Free Service</span>
                </div>
                <span className="emg-action">Call</span>
              </a>

              <a href="tel:1020" className="emergency-btn">
                <span className="emg-icon">🩸</span>
                <div className="emg-text">
                  <span className="emg-label">Blood / Chhipa</span>
                  <span className="emg-num">1020 · Blood Bank</span>
                </div>
                <span className="emg-action purple">Call</span>
              </a>

              <a href="tel:1043" className="emergency-btn">
                <span className="emg-icon">👩‍⚕️</span>
                <div className="emg-text">
                  <span className="emg-label">Women Safety</span>
                  <span className="emg-num">1043 · Punjab Helpline</span>
                </div>
                <span className="emg-action green">Call</span>
              </a>

              <button
                className="emergency-btn"
                onClick={() => navigate("/emergency")}
              >
                <span className="emg-icon">🗺️</span>
                <div className="emg-text">
                  <span className="emg-label">Nearby Hospitals</span>
                  <span className="emg-num">Find on map · Directions</span>
                </div>
                <span className="emg-action" style={{ background: "#D4AF37" }}>
                  View
                </span>
              </button>
            </div>

            <button
              className="emergency-full-btn"
              onClick={() => navigate("/emergency")}
            >
              🏥 click to View All Hospitals & Emergency Contacts➡
            </button>
          </div>
        </section>

        {/* ── Quick Access ── */}
        <section className="section">
          <h2 className="section-title">Quick Access</h2>
          <div
            ref={quickRef}
            className={`quick-access-grid stagger-list ${quickInView ? "visible" : ""}`}
          >
            {quickAccess.map(
              ({ label, sub, icon: Icon, color, iconColor, path }) => (
                <button
                  key={label}
                  className="quick-card card-hover tilt"
                  onClick={() => navigate(path)}
                >
                  <div className="quick-icon" style={{ background: color }}>
                    <Icon size={22} color={iconColor} />
                  </div>
                  <div className="quick-label">{label}</div>
                  <div className="quick-sub">{sub}</div>
                </button>
              ),
            )}
          </div>
        </section>

        {/* ── Trending Nearby ── */}
        <section className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Trending Nearby</h2>
              <p className="section-sub">
                Popular places and services in Lahore
              </p>
            </div>
            <button
              className="view-all-btn wave-underline"
              onClick={() => navigate("/explore")}
            >
              View All <ChevronRight size={16} />
            </button>
          </div>
          <div
            ref={trendRef}
            className={`trending-grid stagger-list ${trendInView ? "visible" : ""}`}
          >
            {trendingItems.map((item) => (
              <div
                key={item.id}
                className="trending-card card-hover gradient-border"
                onClick={() => navigate(item.link || "/explore")}
              >
                <div className="trending-img img-zoom">
                  <img src={item.image} alt={item.name} />
                  <span className="trending-type">{item.type}</span>
                </div>
                <div className="trending-info">
                  <div className="trending-name">{item.name}</div>
                  <div className="trending-meta">
                    <span className="trending-area">{item.area}</span>
                    <span className="trending-rating">
                      <Star size={11} fill="#D4AF37" color="#D4AF37" />{" "}
                      {item.rating}
                    </span>
                  </div>
                  <div className="trending-price">{item.price}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Top Categories ── */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Top Categories</h2>
            <button
              className="view-all-btn wave-underline"
              onClick={() => navigate("/explore")}
            >
              View All <ChevronRight size={16} />
            </button>
          </div>
          <div
            ref={catRef}
            className={`categories-row stagger-list ${catInView ? "visible" : ""}`}
          >
            {topCategories.map((cat) => (
              <button
                key={cat.label}
                className="cat-chip ripple-btn"
                onClick={() => navigate(cat.path)}
              >
                <span className="cat-emoji">{cat.icon}</span>
                <span className="cat-label">{cat.label}</span>
                <span className="cat-count">{cat.count}</span>
              </button>
            ))}
          </div>
        </section>

        {/* ── News + Events row ── */}
        <div className="news-events-row">
          <NewsWidget news={news} loading={newsLoading} />
          <EventsWidget events={events} />
        </div>

        {/* ── Explore Map Teaser ── */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Explore Lahore</h2>
            <button
              className="view-all-btn wave-underline"
              onClick={() => navigate("/explore")}
            >
              View All <ChevronRight size={16} />
            </button>
          </div>
          <div className="explore-tabs">
            {[
              "All",
              "Hotels",
              "Food",
              "Services",
              "Jobs",
              "Events",
              "Rentals",
              "Car Rentals",
            ].map((tab) => (
              <button
                key={tab}
                className={`explore-tab ${tab === "All" ? "active" : ""}`}
                onClick={() => navigate("/explore")}
              >
                {tab}
              </button>
            ))}
          </div>
          <div
            ref={mapRef}
            className={`map-teaser reveal ${mapInView ? "visible" : ""}`}
            onClick={() => navigate("/explore")}
          >
            <div className="map-bg-grid" />
            <div className="map-city-label">Lahore City Map</div>
            <div className="map-overlay-btn">
              <MapPin size={15} /> Open Map
            </div>
            <div className="map-pins">
              {[
                {
                  top: "28%",
                  left: "38%",
                  label: "Hotel",
                  color: "#D4AF37",
                  delay: "0s",
                },
                {
                  top: "52%",
                  left: "58%",
                  label: "Food",
                  color: "#22c55e",
                  delay: "0.3s",
                },
                {
                  top: "68%",
                  left: "32%",
                  label: "Service",
                  color: "#60a5fa",
                  delay: "0.6s",
                },
                {
                  top: "40%",
                  left: "65%",
                  label: "Job",
                  color: "#f472b6",
                  delay: "0.9s",
                },
              ].map((pin, i) => (
                <div
                  key={i}
                  className="map-pin"
                  style={{
                    top: pin.top,
                    left: pin.left,
                    animationDelay: pin.delay,
                  }}
                >
                  <div className="pin-dot" style={{ background: pin.color }} />
                  <div
                    className="pin-ring"
                    style={{ borderColor: pin.color }}
                  />
                  <span>{pin.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── Right Sidebar ── */}
      <div className="home-sidebar">
        {/* Recommended */}
        <div className="sidebar-section">
          <h3 className="sidebar-section-title">Recommended For You</h3>
          <div className="recommended-list">
            {[
              {
                name: "Luxury Hotels in Lahore",
                sub: "Best stays for you",
                icon: Building2,
                color: "#D4AF37",
                path: "/stay",
              },
              {
                name: "Home Cleaning Services",
                sub: "Top rated near you",
                icon: Wrench,
                color: "#22c55e",
                path: "/services",
              },
              {
                name: "Part-time Jobs",
                sub: "Latest opportunities",
                icon: Briefcase,
                color: "#a78bfa",
                path: "/jobs",
              },
              {
                name: "Food Deals",
                sub: "Up to 30% off",
                icon: Utensils,
                color: "#fb923c",
                path: "/food",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rec-item slide-up"
                style={{ animationDelay: `${i * 80}ms` }}
                onClick={() => navigate(item.path)}
              >
                <div
                  className="rec-icon"
                  style={{ background: `${item.color}18` }}
                >
                  <item.icon size={16} color={item.color} />
                </div>
                <div className="rec-info">
                  <div className="rec-name">{item.name}</div>
                  <div className="rec-sub">{item.sub}</div>
                </div>
                <ChevronRight size={14} color="#606070" />
              </div>
            ))}
          </div>
        </div>

        {/* Recently Viewed */}
        <div className="sidebar-section">
          <div className="sidebar-section-header">
            <h3 className="sidebar-section-title">Recently Viewed</h3>
            <button className="view-all-sm">View All</button>
          </div>
          <div className="recent-list">
            {recentDisplay.map((item, i) => (
              <div
                key={i}
                className="recent-item slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <img
                  src={
                    item.image ||
                    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=60"
                  }
                  alt={item.name}
                />
                <div className="recent-info">
                  <div className="recent-name">{item.name}</div>
                  <div className="recent-type">{item.type}</div>
                  <div className="recent-price">{item.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trending widget */}
        <div className="trending-widget">
          <div className="tw-header">
            <TrendingUp size={16} color="#D4AF37" />
            <span>Lahore Trending</span>
          </div>
          {[
            "Electrician Services",
            "Butt Karahi",
            "Hotel Bookings",
            "Part-time Jobs",
          ].map((t, i) => (
            <div
              key={i}
              className="tw-item"
              onClick={() => navigate("/explore")}
            >
              <span className="tw-rank">#{i + 1}</span>
              <span className="tw-name">{t}</span>
              <div className="tw-bar">
                <div
                  className="tw-bar-fill progress-fill"
                  style={{
                    width: `${90 - i * 15}%`,
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
