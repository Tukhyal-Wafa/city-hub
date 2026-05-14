import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Clock, ArrowLeft, Heart, Plus, Phone, Globe, ExternalLink } from 'lucide-react';
import { restaurants } from '../../data/lahoreData';
import { useApp } from '../../contexts/AppContext';
import './RestaurantDetail.css';

export default function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleSaved, isSaved } = useApp();
  const restaurant = restaurants.find(r => r.id === parseInt(id));
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState([]);

  if (!restaurant) return <div className="not-found">Restaurant not found</div>;

  const saved = isSaved(restaurant.id, 'Restaurant');
  const menuCategories = ['All', ...new Set(restaurant.menu.map(m => m.category))];
  const filteredMenu = activeCategory === 'All' ? restaurant.menu : restaurant.menu.filter(m => m.category === activeCategory);

  const addToCart = (item) => {
    setCart(prev => {
      const exists = prev.find(c => c.name === item.name);
      if (exists) return prev.map(c => c.name === item.name ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="restaurant-detail-page">
      <button className="back-btn" onClick={() => navigate('/food')}>
        <ArrowLeft size={18} /> Back to Restaurants
      </button>

      <div className="restaurant-hero">
        <img src={restaurant.images[0]} alt={restaurant.name} />
        <div className="restaurant-hero-overlay">
          <div className="restaurant-hero-info">
            <h1>{restaurant.name}</h1>
            <div className="restaurant-hero-meta">
              <span className="cuisine-badge">{restaurant.category}</span>
              <div className="hero-rating">
                <Star size={14} fill="#FBBF24" color="#FBBF24" />
                <span>{restaurant.rating} ({restaurant.reviews} reviews)</span>
              </div>
            </div>
          </div>
          <button className={`save-btn ${saved ? 'saved' : ''}`} onClick={() => toggleSaved({ ...restaurant, type: 'Restaurant' })}>
            <Heart size={20} fill={saved ? '#EF4444' : 'none'} color={saved ? '#EF4444' : '#fff'} />
          </button>
        </div>
      </div>

      <div className="restaurant-detail-container">
        <div className="restaurant-detail-main">
          <div className="restaurant-info-card">
            <div className="info-row">
              <MapPin size={16} color="#A0A0B0" />
              <span>{restaurant.location}</span>
            </div>
            <div className="info-row">
              <Clock size={16} color="#A0A0B0" />
              <span>{restaurant.openTime}</span>
            </div>
            <p className="restaurant-desc">{restaurant.description}</p>
          </div>

          <div className="menu-section">
            <h3>Menu</h3>
            <div className="menu-categories">
              {menuCategories.map(cat => (
                <button
                  key={cat}
                  className={`menu-cat-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="menu-items">
              {filteredMenu.map((item, i) => (
                <div key={i} className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name">{item.name}</div>
                    <div className="menu-item-category">{item.category}</div>
                    <div className="menu-item-price">PKR {item.price.toLocaleString()}</div>
                  </div>
                  <button className="add-to-cart-btn" onClick={() => addToCart(item)}>
                    <Plus size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="restaurant-detail-sidebar">
          <div className="order-card">
            <h3>Your Order</h3>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-cart-icon">🛒</div>
                <p>Add items from the menu</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item, i) => (
                    <div key={i} className="cart-item">
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-qty">x{item.qty}</div>
                      <div className="cart-item-price">PKR {(item.price * item.qty).toLocaleString()}</div>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  <span>Total</span>
                  <span>PKR {cartTotal.toLocaleString()}</span>
                </div>
                {restaurant.bookingUrl && (
                  <a href={restaurant.bookingUrl} target="_blank" rel="noopener noreferrer" className="order-btn-link">
                    Order on Foodpanda <ExternalLink size={14} />
                  </a>
                )}
              </>
            )}

            <div className="restaurant-real-actions">
              {restaurant.phone && (
                <a href={`tel:${restaurant.phone}`} className="rest-call-btn">
                  <Phone size={15} /> Call Restaurant
                </a>
              )}
              {restaurant.website && (
                <a href={restaurant.website} target="_blank" rel="noopener noreferrer" className="rest-website-btn">
                  <Globe size={15} /> Order Online <ExternalLink size={12} />
                </a>
              )}
            </div>

            <button className="reserve-btn" onClick={() => restaurant.phone && (window.location.href = `tel:${restaurant.phone}`)}>
              📞 Reserve a Table
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
