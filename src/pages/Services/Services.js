import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, Shield, Search, ExternalLink, Phone } from 'lucide-react';
import { services } from '../../data/lahoreData';
import useInView from '../../hooks/useInView';
import './Services.css';

const categories = [
  { id: 'all',           label: 'All Services',  icon: '🔧' },
  { id: 'Electrician',   label: 'Electrician',   icon: '⚡' },
  { id: 'Plumber',       label: 'Plumber',       icon: '🚿' },
  { id: 'AC Repair',     label: 'AC Repair',     icon: '❄️' },
  { id: 'House Cleaning',label: 'Cleaning',      icon: '🧹' },
  { id: 'Movers',        label: 'Movers',        icon: '🚚' },
];

function ServiceCard({ service, index, onClick }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`service-card card-hover gradient-border reveal ${inView ? 'visible' : ''}`}
      style={{ transitionDelay: `${(index % 4) * 0.08}s` }}
      onClick={onClick}
    >
      <div className="service-card-img img-zoom">
        <img src={service.image} alt={service.name} />
        {service.verified && (
          <div className="verified-tag">
            <Shield size={12} /> Verified
          </div>
        )}
      </div>
      <div className="service-card-body">
        <div className="service-card-header">
          <div className="service-name">{service.name}</div>
          <div className="service-category-tag">{service.category}</div>
        </div>
        <div className="service-location">
          <MapPin size={12} color="#A0A0B0" />
          <span>{service.area} · {service.distance}</span>
        </div>
        <div className="service-rating">
          <Star size={13} fill="#FBBF24" color="#FBBF24" />
          <span>{service.rating}</span>
          <span className="review-count">({service.reviews} reviews)</span>
        </div>
        <div className="service-footer">
          <div className="service-price">{service.price}</div>
          <div className="service-card-actions" onClick={e => e.stopPropagation()}>
            {service.phone && (
              <a href={`tel:${service.phone}`} className="svc-call-btn" title={`Call ${service.phone}`}>
                <Phone size={13} />
              </a>
            )}
            <button
              className="book-btn ripple-btn"
              onClick={e => { e.stopPropagation(); onClick(); }}
            >
              Book
            </button>
            {service.bookingUrl && (
              <a
                href={service.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="svc-web-btn"
                title="Book Online"
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [headerRef, headerInView] = useInView();
  const navigate = useNavigate();

  const filtered = services.filter(s => {
    const matchCat = activeCategory === 'all' || s.category === activeCategory;
    const matchSearch = !searchQuery ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="services-page">
      <div ref={headerRef} className={`page-header reveal ${headerInView ? 'visible' : ''}`}>
        <h1>Services in Lahore</h1>
        <p>Hire trusted professionals for any task</p>
      </div>

      <div className={`search-bar reveal ${headerInView ? 'visible delay-1' : ''}`}>
        <Search size={18} color="#606070" />
        <input
          type="text"
          placeholder="Search services..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      <div className={`category-pills stagger-list ${headerInView ? 'visible' : ''}`}>
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`cat-pill ripple-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      <div className="services-grid">
        {filtered.map((service, i) => (
          <ServiceCard
            key={service.id}
            service={service}
            index={i}
            onClick={() => navigate(`/services/${service.id}`)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="no-results bounce-in">
          <div className="no-results-icon">🔧</div>
          <h3>No services found</h3>
          <p>Try a different category or search term</p>
        </div>
      )}
    </div>
  );
}
