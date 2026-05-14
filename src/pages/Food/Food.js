import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, Clock, Search, ExternalLink, Phone } from 'lucide-react';
import { restaurants } from '../../data/lahoreData';
import './Food.css';

const cuisines = ['All', 'Pakistani', 'Mughlai', 'Continental', 'Fast Food', 'Chinese'];

export default function Food() {
  const [activeCuisine, setActiveCuisine] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recommended');
  const navigate = useNavigate();

  const filtered = restaurants.filter(r => {
    const matchCuisine = activeCuisine === 'All' || r.category === activeCuisine;
    const matchSearch = !searchQuery || r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.area.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCuisine && matchSearch;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price_low') return a.price - b.price;
    if (sortBy === 'price_high') return b.price - a.price;
    return 0;
  });

  return (
    <div className="food-page">
      <div className="page-header">
        <h1>Restaurants in Lahore</h1>
        <p>Discover the best food Lahore has to offer</p>
      </div>

      <div className="food-search-row">
        <div className="search-bar">
          <Search size={18} color="#606070" />
          <input
            type="text"
            placeholder="Search restaurants..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="recommended">Recommended</option>
          <option value="rating">Top Rated</option>
          <option value="price_low">Price: Low to High</option>
          <option value="price_high">Price: High to Low</option>
        </select>
      </div>

      <div className="cuisine-pills">
        {cuisines.map(c => (
          <button
            key={c}
            className={`cuisine-pill ${activeCuisine === c ? 'active' : ''}`}
            onClick={() => setActiveCuisine(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="restaurants-grid">
        {sorted.map(restaurant => (
          <div key={restaurant.id} className="restaurant-card" onClick={() => navigate(`/food/${restaurant.id}`)}>
            <div className="restaurant-img">
              <img src={restaurant.image} alt={restaurant.name} />
              <span className="cuisine-tag">{restaurant.category}</span>
            </div>
            <div className="restaurant-body">
              <div className="restaurant-name">{restaurant.name}</div>
              <div className="restaurant-location">
                <MapPin size={12} color="#A0A0B0" />
                <span>{restaurant.area}</span>
                <span className="dot">·</span>
                <span>{restaurant.distance}</span>
              </div>
              <div className="restaurant-meta">
                <div className="restaurant-rating">
                  <Star size={13} fill="#FBBF24" color="#FBBF24" />
                  <span>{restaurant.rating}</span>
                  <span className="review-count">({restaurant.reviews})</span>
                </div>
                <div className="restaurant-hours">
                  <Clock size={12} color="#A0A0B0" />
                  <span>{restaurant.openTime}</span>
                </div>
              </div>
              <div className="restaurant-price">{restaurant.priceRange}</div>
              <div className="restaurant-card-actions" onClick={e => e.stopPropagation()}>
                {restaurant.phone && (
                  <a href={`tel:${restaurant.phone}`} className="rest-card-call">
                    <Phone size={13} /> Call
                  </a>
                )}
                {restaurant.bookingUrl && (
                  <a href={restaurant.bookingUrl} target="_blank" rel="noopener noreferrer" className="rest-card-order">
                    Order Online <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {sorted.length === 0 && (
        <div className="no-results">
          <div className="no-results-icon">🍽️</div>
          <h3>No restaurants found</h3>
          <p>Try a different cuisine or search term</p>
        </div>
      )}
    </div>
  );
}
