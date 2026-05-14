import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Star, MapPin, Search, ExternalLink, Phone } from 'lucide-react';
import { hotels, carRentals } from '../../data/lahoreData';
import './Stay.css';

// Real Lahore car rental portals
const CAR_PORTALS = [
  { name: 'PakWheels Rentals', url: 'https://www.pakwheels.com/car-rental/', icon: '🚗', desc: "Pakistan's #1 car portal" },
  { name: 'Carmudi Pakistan',  url: 'https://www.carmudi.com.pk/car-rental/lahore', icon: '🚙', desc: 'Verified car rentals' },
  { name: 'OLX Cars Lahore',   url: 'https://www.olx.com.pk/cars_c100/lahore_l2/', icon: '📋', desc: 'Local classifieds' },
  { name: 'Careem Intercity',  url: 'https://www.careem.com/en-pk/', icon: '🟢', desc: 'Intercity rides' },
  { name: 'inDrive Lahore',    url: 'https://indrive.com/en/cities/lahore/', icon: '🔵', desc: 'Negotiate your fare' },
  { name: 'Bykea Lahore',      url: 'https://bykea.com/', icon: '🏍️', desc: 'Bike & car rides' },
];

const CAR_TYPES = ['All', 'Sedan', 'SUV', 'Hatchback', 'Van', 'Luxury'];

export default function Stay() {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'hotels');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');
  const [carType, setCarType] = useState('All');
  const [carSearch, setCarSearch] = useState('');
  const [driverFilter, setDriverFilter] = useState('all'); // all | driver | self
  const navigate = useNavigate();

  const filteredHotels = hotels.filter(h => {
    const matchSearch = !searchQuery || h.name.toLowerCase().includes(searchQuery.toLowerCase()) || h.area.toLowerCase().includes(searchQuery.toLowerCase());
    const matchPrice = priceFilter === 'all' ||
      (priceFilter === 'budget' && h.price < 15000) ||
      (priceFilter === 'mid' && h.price >= 15000 && h.price < 25000) ||
      (priceFilter === 'luxury' && h.price >= 25000);
    return matchSearch && matchPrice;
  });

  const filteredCars = carRentals.filter(c => {
    const matchType   = carType === 'All' || c.type === carType;
    const matchSearch = !carSearch || c.name.toLowerCase().includes(carSearch.toLowerCase()) || c.type.toLowerCase().includes(carSearch.toLowerCase());
    const matchDriver = driverFilter === 'all' || (driverFilter === 'driver' && c.withDriver) || (driverFilter === 'self' && c.withoutDriver);
    return matchType && matchSearch && matchDriver;
  });

  return (
    <div className="stay-page">
      <div className="page-header">
        <h1>Stay &amp; Travel in Lahore</h1>
        <p>Hotels, car rentals, and accommodation — all in one place</p>
      </div>

      <div className="stay-tabs">
        {[
          { id: 'hotels',  label: '🏨 Hotels' },
          { id: 'cars',    label: '🚗 Car Rentals' },
          { id: 'rentals', label: '🏠 Rentals' },
        ].map(tab => (
          <button key={tab.id} className={`stay-tab ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Hotels ── */}
      {activeTab === 'hotels' && (
        <>
          <div className="stay-filters">
            <div className="search-bar">
              <Search size={18} color="#606070" />
              <input type="text" placeholder="Search hotels by name or area..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
            </div>
            <div className="filter-pills">
              {[{ id: 'all', label: 'All' }, { id: 'budget', label: 'Budget (<15K)' }, { id: 'mid', label: 'Mid (15K–25K)' }, { id: 'luxury', label: 'Luxury (25K+)' }].map(f => (
                <button key={f.id} className={`filter-pill ${priceFilter === f.id ? 'active' : ''}`} onClick={() => setPriceFilter(f.id)}>{f.label}</button>
              ))}
            </div>
          </div>

          {filteredHotels.length === 0 ? (
            <div className="no-results"><div className="no-results-icon">🏨</div><h3>No hotels found</h3><p>Try a different search or filter</p></div>
          ) : (
            <div className="hotels-list">
              {filteredHotels.map(hotel => (
                <div key={hotel.id} className="hotel-card" onClick={() => navigate(`/stay/hotel/${hotel.id}`)}>
                  <div className="hotel-card-img">
                    <img src={hotel.image} alt={hotel.name} />
                    <span className="hotel-category">{hotel.category}</span>
                  </div>
                  <div className="hotel-card-body">
                    <div className="hotel-name">{hotel.name}</div>
                    <div className="hotel-location"><MapPin size={13} color="#A0A0B0" /><span>{hotel.location}</span></div>
                    <div className="hotel-rating">
                      <Star size={14} fill="#D4AF37" color="#D4AF37" />
                      <span>{hotel.rating}</span>
                      <span className="review-count">({hotel.reviews} reviews)</span>
                    </div>
                    <div className="hotel-amenities">
                      {hotel.amenities.slice(0, 4).map(a => <span key={a} className="amenity-tag">{a}</span>)}
                    </div>
                  </div>
                  <div className="hotel-card-right">
                    <div className="hotel-price">
                      <span className="price-amount">PKR {hotel.price.toLocaleString()}</span>
                      <span className="price-unit">/night</span>
                    </div>
                    <button className="view-btn" onClick={e => { e.stopPropagation(); navigate(`/stay/hotel/${hotel.id}`); }}>View Now</button>
                    {hotel.phone && (
                      <a href={`tel:${hotel.phone}`} className="hotel-call-sm" onClick={e => e.stopPropagation()}>
                        <Phone size={13} /> {hotel.phone}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* ── Car Rentals ── */}
      {activeTab === 'cars' && (
        <>
          {/* Real portals */}
          <div className="car-portals-section">
            <h3 className="portals-title">🌐 Book on Trusted Platforms</h3>
            <div className="car-portals-grid">
              {CAR_PORTALS.map(p => (
                <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="car-portal-card">
                  <span className="portal-icon">{p.icon}</span>
                  <div className="portal-info">
                    <div className="portal-name">{p.name}</div>
                    <div className="portal-desc">{p.desc}</div>
                  </div>
                  <ExternalLink size={13} color="#D4AF37" />
                </a>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div className="car-filters">
            <div className="search-bar">
              <Search size={16} color="#606070" />
              <input type="text" placeholder="Search cars..." value={carSearch} onChange={e => setCarSearch(e.target.value)} />
            </div>
            <div className="filter-pills">
              {CAR_TYPES.map(t => (
                <button key={t} className={`filter-pill ${carType === t ? 'active' : ''}`} onClick={() => setCarType(t)}>{t}</button>
              ))}
            </div>
            <div className="filter-pills">
              {[{ id: 'all', label: 'All Options' }, { id: 'driver', label: '👨‍✈️ With Driver' }, { id: 'self', label: '🔑 Self Drive' }].map(f => (
                <button key={f.id} className={`filter-pill ${driverFilter === f.id ? 'active' : ''}`} onClick={() => setDriverFilter(f.id)}>{f.label}</button>
              ))}
            </div>
          </div>

          <div className="cars-count">{filteredCars.length} cars available</div>

          <div className="cars-grid">
            {filteredCars.map(car => (
              <div key={car.id} className="car-card">
                <div className="car-img">
                  <img src={car.image} alt={car.name} />
                  <span className="car-type">{car.type}</span>
                  {car.company && <span className="car-company-badge">{car.company}</span>}
                </div>
                <div className="car-body">
                  <div className="car-name">{car.name}</div>
                  <div className="car-location"><MapPin size={12} color="#A0A0B0" /><span>{car.location}</span></div>
                  <div className="car-rating">
                    <Star size={13} fill="#D4AF37" color="#D4AF37" />
                    <span>{car.rating}</span>
                    <span style={{ color: '#A0A0B0', fontSize: 11 }}>({car.reviews} reviews)</span>
                  </div>
                  <div className="car-features">
                    {car.features.map(f => <span key={f} className="feature-tag">{f}</span>)}
                  </div>
                  <div className="car-options">
                    {car.withDriver    && <span className="option-tag">👨‍✈️ With Driver</span>}
                    {car.withoutDriver && <span className="option-tag">🔑 Self Drive</span>}
                  </div>
                  <div className="car-footer">
                    <div className="car-price">PKR {car.price.toLocaleString()}<span>/day</span></div>
                    <a href={car.bookingUrl} target="_blank" rel="noopener noreferrer" className="book-btn">
                      Book <ExternalLink size={12} />
                    </a>
                  </div>
                  {car.phone && (
                    <a href={`tel:${car.phone}`} className="car-call-btn">
                      <Phone size={14} /> Call: {car.phone}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredCars.length === 0 && (
            <div className="no-results"><div className="no-results-icon">🚗</div><h3>No cars found</h3><p>Try different filters</p></div>
          )}
        </>
      )}

      {/* ── Rentals ── */}
      {activeTab === 'rentals' && (
        <div className="rentals-section">
          <div className="rentals-header">
            <h2>🏠 Property Rentals in Lahore</h2>
            <p>Find apartments, houses, and rooms for rent across Lahore</p>
          </div>
          <div className="rental-portals-grid">
            {[
              { name: 'Zameen.com',    url: 'https://www.zameen.com/Rentals/Lahore-1-1.html',          icon: '🏠', desc: "Pakistan's #1 property portal", color: '#EF4444' },
              { name: 'Graana.com',    url: 'https://www.graana.com/rent/lahore/',                     icon: '🏡', desc: 'Smart property search',       color: '#60A5FA' },
              { name: 'Lamudi.pk',     url: 'https://www.lamudi.com.pk/lahore/for-rent/',              icon: '🏢', desc: 'Verified listings',            color: '#22C55E' },
              { name: 'OLX Property',  url: 'https://www.olx.com.pk/property-for-rent_c1581/lahore_l2/', icon: '📋', desc: 'Local classifieds',         color: '#D4AF37' },
              { name: 'Bayut.pk',      url: 'https://www.bayut.pk/to-rent/property/lahore/',           icon: '🔑', desc: 'Premium listings',            color: '#A78BFA' },
              { name: 'Property.com.pk',url:'https://www.property.com.pk/rent/lahore/',                icon: '🏗️', desc: 'New developments',           color: '#FBBF24' },
            ].map(p => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="rental-portal-card">
                <div className="rental-portal-icon" style={{ background: p.color + '18', color: p.color }}>{p.icon}</div>
                <div className="rental-portal-info">
                  <div className="rental-portal-name">{p.name}</div>
                  <div className="rental-portal-desc">{p.desc}</div>
                </div>
                <ExternalLink size={14} color={p.color} />
              </a>
            ))}
          </div>
          <div className="rental-tips">
            <h3>💡 Rental Tips for Lahore</h3>
            <ul>
              <li>DHA & Bahria Town — premium gated communities, higher rent</li>
              <li>Gulberg & Model Town — central location, good amenities</li>
              <li>Johar Town & Faisal Town — affordable, family-friendly</li>
              <li>Always verify ownership documents before paying advance</li>
              <li>Average 1-bed apartment: PKR 25,000–60,000/month</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

