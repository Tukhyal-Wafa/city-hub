import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Star, MapPin } from 'lucide-react';
import { hotels, services, restaurants, jobs, carRentals } from '../../data/lahoreData';
import useInView from '../../hooks/useInView';
import './Explore.css';

const categories = [
  { id: 'all',      label: 'All',      icon: '🌟' },
  { id: 'hotels',   label: 'Hotels',   icon: '🏨' },
  { id: 'cars',     label: 'Cars',     icon: '🚗' },
  { id: 'food',     label: 'Food',     icon: '🍔' },
  { id: 'jobs',     label: 'Jobs',     icon: '💼' },
  { id: 'services', label: 'Services', icon: '🔧' },
  { id: 'events',   label: 'Events',   icon: '🎉' },
];

const allItems = [
  ...hotels.map(h    => ({ ...h, itemType: 'Hotel',      path: '/stay' })),
  ...services.map(s  => ({ ...s, itemType: 'Service',    path: '/services' })),
  ...restaurants.map(r => ({ ...r, itemType: 'Restaurant', path: '/food' })),
  ...jobs.map(j      => ({ ...j, itemType: 'Job',        path: '/jobs', price: j.salaryMin })),
  ...carRentals.map(c => ({ ...c, itemType: 'Car Rental', path: '/stay' })),
];

function ExploreCard({ item, index, onClick }) {
  const [ref, inView] = useInView();
  const getPrice = () => {
    if (item.itemType === 'Hotel')      return `PKR ${item.price?.toLocaleString()}/night`;
    if (item.itemType === 'Service')    return item.price;
    if (item.itemType === 'Restaurant') return item.priceRange;
    if (item.itemType === 'Job')        return item.salary;
    if (item.itemType === 'Car Rental') return `PKR ${item.price?.toLocaleString()}/day`;
    return '';
  };

  const typeColors = {
    Hotel: '#e8f0fe', Service: '#e6f4ea', Restaurant: '#fef7e0',
    Job: '#f3e8fd', 'Car Rental': '#e8f5e9'
  };

  return (
    <div
      ref={ref}
      className={`explore-card card-hover reveal ${inView ? 'visible' : ''}`}
      style={{ transitionDelay: `${(index % 4) * 0.07}s` }}
      onClick={onClick}
    >
      <div className="explore-card-img img-zoom">
        <img src={item.image} alt={item.name || item.title} />
        <span className="explore-card-type" style={{ background: typeColors[item.itemType] || '#f0f0f0', color: '#F0F0F5' }}>
          {item.itemType}
        </span>
        {item.verified && <span className="verified-badge">✓ Verified</span>}
      </div>
      <div className="explore-card-body">
        <div className="explore-card-name">{item.name || item.title}</div>
        <div className="explore-card-meta">
          <MapPin size={12} color="#A0A0B0" />
          <span>{item.area || item.location}</span>
        </div>
        {item.rating && (
          <div className="explore-card-rating">
            <Star size={13} fill="#D4AF37" color="#D4AF37" />
            <span>{item.rating}</span>
            <span className="review-count">({item.reviews})</span>
          </div>
        )}
        <div className="explore-card-price">{getPrice()}</div>
        {/* Real action buttons */}
        <div className="explore-card-actions" onClick={e => e.stopPropagation()}>
          {item.phone && (
            <a href={`tel:${item.phone}`} className="ec-call-btn" title="Call">
              📞
            </a>
          )}
          {(item.bookingUrl || item.applyUrl || item.website) && (
            <a
              href={item.bookingUrl || item.applyUrl || item.website}
              target="_blank"
              rel="noopener noreferrer"
              className="ec-link-btn"
              title={item.itemType === 'Job' ? 'Apply Now' : 'Book / Visit'}
            >
              {item.itemType === 'Job' ? '📝 Apply' : '🔗 Book'}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Explore() {
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [sortBy, setSortBy] = useState('recommended');
  const [headerRef, headerInView] = useInView();
  const navigate = useNavigate();

  const filtered = allItems.filter(item => {
    const matchCat =
      activeCategory === 'all' ||
      (activeCategory === 'hotels'   && item.itemType === 'Hotel') ||
      (activeCategory === 'food'     && item.itemType === 'Restaurant') ||
      (activeCategory === 'services' && item.itemType === 'Service') ||
      (activeCategory === 'jobs'     && item.itemType === 'Job') ||
      (activeCategory === 'cars'     && item.itemType === 'Car Rental');
    const matchSearch = !searchQuery ||
      item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.area?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'rating')      return (b.rating || 0) - (a.rating || 0);
    if (sortBy === 'price_low')   return (a.price || a.priceMin || 0) - (b.price || b.priceMin || 0);
    if (sortBy === 'price_high')  return (b.price || b.priceMin || 0) - (a.price || a.priceMin || 0);
    return 0;
  });

  const getItemPath = (item) => {
    if (item.itemType === 'Hotel')      return `/stay/hotel/${item.id}`;
    if (item.itemType === 'Service')    return `/services/${item.id}`;
    if (item.itemType === 'Restaurant') return `/food/${item.id}`;
    if (item.itemType === 'Job')        return `/jobs/${item.id}`;
    return item.path;
  };

  return (
    <div className="explore-page">
      <div ref={headerRef} className={`explore-header reveal ${headerInView ? 'visible' : ''}`}>
        <h1>Explore Lahore</h1>
        <p>Discover hotels, services, food, jobs and more</p>
      </div>

      <div className={`explore-search-bar reveal delay-1 ${headerInView ? 'visible' : ''}`}>
        <Search size={18} color="#606070" />
        <input
          type="text"
          placeholder="Search hotels, services, food, jobs..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      <div className={`explore-categories stagger-list ${headerInView ? 'visible' : ''}`}>
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`explore-cat-btn ripple-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      <div className="explore-toolbar">
        <span className="results-count">{sorted.length} results found</span>
        <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="recommended">Recommended</option>
          <option value="rating">Top Rated</option>
          <option value="price_low">Price: Low to High</option>
          <option value="price_high">Price: High to Low</option>
        </select>
      </div>

      <div className="explore-grid">
        {sorted.map((item, i) => (
          <ExploreCard
            key={`${item.itemType}-${item.id}`}
            item={item}
            index={i}
            onClick={() => navigate(getItemPath(item))}
          />
        ))}
      </div>

      {sorted.length === 0 && (
        <div className="no-results bounce-in">
          <div className="no-results-icon">🔍</div>
          <h3>No results found</h3>
          <p>Try a different search or category</p>
        </div>
      )}
    </div>
  );
}
