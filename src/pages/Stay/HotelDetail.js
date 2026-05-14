import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Heart, ArrowLeft, Wifi, Car, Dumbbell, Utensils, Waves, Sparkles, Phone, Globe, ExternalLink } from 'lucide-react';
import { hotels } from '../../data/lahoreData';
import { useApp } from '../../contexts/AppContext';
import './HotelDetail.css';

const amenityIconMap = { WiFi: Wifi, Parking: Car, Gym: Dumbbell, Restaurant: Utensils, Pool: Waves, Spa: Sparkles };

export default function HotelDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addBooking, toggleSaved, isSaved } = useApp();
  const hotel = hotels.find(h => h.id === parseInt(id));
  const [activeImg, setActiveImg] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [showModal, setShowModal] = useState(false);

  if (!hotel) return <div className="not-found">Hotel not found</div>;

  const saved = isSaved(hotel.id, 'Hotel');

  const handleBook = () => {
    if (!selectedRoom || !checkIn || !checkOut) {
      alert('Please select room, check-in and check-out dates');
      return;
    }
    const room = hotel.rooms.find(r => r.type === selectedRoom);
    addBooking({
      type: 'Hotel',
      name: hotel.name,
      provider: hotel.name,
      providerImage: hotel.image,
      date: `${checkIn} – ${checkOut}`,
      time: 'Check-in 2:00 PM',
      address: hotel.location,
      price: room.price,
      paymentMethod: 'Credit Card',
      phone: '+92 42 111505505',
    });
    setShowModal(true);
    setTimeout(() => navigate('/bookings'), 2000);
  };

  return (
    <div className="hotel-detail-page">
      <button className="back-btn" onClick={() => navigate('/stay')}>
        <ArrowLeft size={18} /> Back to Hotels
      </button>

      <div className="hotel-gallery">
        <div className="gallery-main">
          <img src={hotel.images[activeImg]} alt={hotel.name} />
        </div>
        <div className="gallery-thumbs">
          {hotel.images.map((img, i) => (
            <div key={i} className={`gallery-thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
              <img src={img} alt="" />
            </div>
          ))}
          {hotel.images.length > 3 && (
            <div className="gallery-more">+{hotel.images.length - 3} more</div>
          )}
        </div>
      </div>

      <div className="hotel-detail-container">
        <div className="hotel-detail-main">
          <div className="hotel-detail-header">
            <div>
              <h1 className="hotel-detail-name">{hotel.name}</h1>
              <div className="hotel-detail-location">
                <MapPin size={16} color="#A0A0B0" />
                <span>{hotel.location}</span>
              </div>
              <div className="hotel-detail-rating">
                <Star size={16} fill="#FBBF24" color="#FBBF24" />
                <span className="rating-val">{hotel.rating}</span>
                <span className="rating-label">Excellent</span>
                <span className="review-count">({hotel.reviews} reviews)</span>
              </div>
            </div>
            <button className={`save-btn ${saved ? 'saved' : ''}`} onClick={() => toggleSaved({ ...hotel, type: 'Hotel' })}>
              <Heart size={20} fill={saved ? '#EF4444' : 'none'} color={saved ? '#EF4444' : '#A0A0B0'} />
            </button>
          </div>

          <div className="hotel-section">
            <h3>About Property</h3>
            <p>{hotel.description}</p>
          </div>

          <div className="hotel-section">
            <h3>Amenities</h3>
            <div className="amenities-grid">
              {hotel.amenities.map(a => {
                const Icon = amenityIconMap[a];
                return (
                  <div key={a} className="amenity-item">
                    {Icon ? <Icon size={18} color="#60A5FA" /> : <span>✓</span>}
                    <span>{a}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hotel-section">
            <h3>Guest Reviews</h3>
            <div className="reviews-summary">
              <div className="rating-big">{hotel.rating}</div>
              <div className="rating-bars">
                {[['Cleanliness', 4.8], ['Service', 4.7], ['Location', 4.5], ['Value', 4.3]].map(([label, val]) => (
                  <div key={label} className="rating-bar-row">
                    <span>{label}</span>
                    <div className="rating-bar">
                      <div className="rating-bar-fill" style={{ width: `${(val / 5) * 100}%` }} />
                    </div>
                    <span>{val}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="review-item">
              <div className="reviewer-info">
                <div className="reviewer-avatar">A</div>
                <div>
                  <div className="reviewer-name">Ali Khan</div>
                  <div className="reviewer-date">May 2024</div>
                </div>
              </div>
              <p className="review-text">Excellent hotel with world-class service. The rooms are spacious and the food is amazing. Highly recommended for business and leisure travelers.</p>
            </div>
          </div>
        </div>

        <div className="hotel-detail-sidebar">
          <div className="booking-card">
            <div className="booking-price">
              <span className="price-amount">PKR {hotel.price.toLocaleString()}</span>
              <span className="price-unit">/night</span>
            </div>

            <div className="booking-form">
              <div className="date-row">
                <div className="form-group">
                  <label>Check-in</label>
                  <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                </div>
                <div className="form-group">
                  <label>Check-out</label>
                  <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} min={checkIn || new Date().toISOString().split('T')[0]} />
                </div>
              </div>

              <div className="form-group">
                <label>Select Room</label>
                <div className="room-options">
                  {hotel.rooms.map(room => (
                    <div
                      key={room.type}
                      className={`room-option ${selectedRoom === room.type ? 'selected' : ''} ${!room.available ? 'unavailable' : ''}`}
                      onClick={() => room.available && setSelectedRoom(room.type)}
                    >
                      <div className="room-type">{room.type}</div>
                      <div className="room-price">PKR {room.price.toLocaleString()}/night</div>
                      {!room.available && <div className="room-unavailable">Unavailable</div>}
                    </div>
                  ))}
                </div>
              </div>

              <button className="book-now-btn" onClick={handleBook}>Book Now (Save to Bookings)</button>

              <div className="hotel-real-actions">
                {hotel.bookingUrl && (
                  <a href={hotel.bookingUrl} target="_blank" rel="noopener noreferrer" className="hotel-book-online-btn">
                    <Globe size={16} /> Book on Booking.com <ExternalLink size={13} />
                  </a>
                )}
                {hotel.phone && (
                  <a href={`tel:${hotel.phone}`} className="hotel-call-btn">
                    <Phone size={16} /> {hotel.phone}
                  </a>
                )}
                {hotel.website && (
                  <a href={hotel.website} target="_blank" rel="noopener noreferrer" className="hotel-website-btn">
                    <Globe size={16} /> Official Website <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="booking-modal">
          <div className="booking-modal-content">
            <div className="success-icon">✓</div>
            <h3>Booking Confirmed!</h3>
            <p>Your hotel booking has been placed</p>
          </div>
        </div>
      )}
    </div>
  );
}
