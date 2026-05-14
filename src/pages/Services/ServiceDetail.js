import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Shield, Phone, Clock, CheckCircle, ArrowLeft, Globe, ExternalLink } from 'lucide-react';
import { services } from '../../data/lahoreData';
import { useApp } from '../../contexts/AppContext';
import './ServiceDetail.css';

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addBooking } = useApp();
  const service = services.find(s => s.id === parseInt(id));
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [showBookingModal, setShowBookingModal] = useState(false);

  if (!service) return <div className="not-found">Service not found</div>;

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) {
      alert('Please select date and time');
      return;
    }
    addBooking({
      type: 'Service',
      name: service.category,
      provider: service.name,
      providerImage: service.image,
      date: selectedDate,
      time: selectedTime,
      address: service.location,
      price: service.priceMin,
      paymentMethod: 'Cash',
      phone: service.phone,
    });
    setShowBookingModal(true);
    setTimeout(() => {
      navigate('/bookings');
    }, 2000);
  };

  return (
    <div className="service-detail-page">
      <button className="back-btn" onClick={() => navigate('/services')}>
        <ArrowLeft size={18} /> Back to Services
      </button>

      <div className="service-detail-container">
        <div className="service-detail-main">
          <div className="service-detail-header">
            <img src={service.image} alt={service.name} className="service-detail-img" />
            <div className="service-detail-info">
              <div className="service-detail-name">{service.name}</div>
              <div className="service-detail-category">{service.category}</div>
              <div className="service-detail-meta">
                <div className="meta-item">
                  <Star size={16} fill="#FBBF24" color="#FBBF24" />
                  <span>{service.rating} ({service.reviews} reviews)</span>
                </div>
                <div className="meta-item">
                  <MapPin size={16} color="#A0A0B0" />
                  <span>{service.location}</span>
                </div>
                {service.verified && (
                  <div className="meta-item verified">
                    <Shield size={16} color="#22C55E" />
                    <span>Verified Provider</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="service-detail-section">
            <h3>About</h3>
            <p>{service.about}</p>
          </div>

          <div className="service-detail-section">
            <h3>Skills & Expertise</h3>
            <div className="skills-list">
              {service.skills.map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>

          <div className="service-detail-section">
            <h3>Services Offered</h3>
            <div className="services-list">
              {service.servicesList.map((s, i) => (
                <div key={i} className="service-item">
                  <CheckCircle size={16} color="#22C55E" />
                  <div className="service-item-info">
                    <div className="service-item-name">{s.name}</div>
                    <div className="service-item-price">{s.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="service-detail-section">
            <h3>Availability</h3>
            <div className="availability-days">
              {Object.entries(service.availability).map(([day, available]) => (
                <div key={day} className={`day-chip ${available ? 'available' : 'unavailable'}`}>
                  {day}
                </div>
              ))}
            </div>
            <div className="working-hours">
              <Clock size={16} />
              <span>{service.workingHours}</span>
            </div>
          </div>
        </div>

        <div className="service-detail-sidebar">
          <div className="booking-card">
            <div className="booking-price">
              <span className="price-label">Starting from</span>
              <span className="price-value">{service.price}</span>
            </div>

            <div className="booking-form">
              <div className="form-group">
                <label>Select Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={e => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div className="form-group">
                <label>Select Time</label>
                <select value={selectedTime} onChange={e => setSelectedTime(e.target.value)}>
                  <option value="">Choose time</option>
                  <option value="9:00 AM – 11:00 AM">9:00 AM – 11:00 AM</option>
                  <option value="11:00 AM – 1:00 PM">11:00 AM – 1:00 PM</option>
                  <option value="2:00 PM – 4:00 PM">2:00 PM – 4:00 PM</option>
                  <option value="4:00 PM – 6:00 PM">4:00 PM – 6:00 PM</option>
                </select>
              </div>
              <button className="book-now-btn" onClick={handleBooking}>
                Book Now
              </button>
            </div>

            <div className="provider-contact">
              <Phone size={16} />
              <a href={`tel:${service.phone}`} className="contact-link">{service.phone}</a>
            </div>

            <div className="real-action-btns">
              <a
                href={`tel:${service.phone}`}
                className="call-real-btn"
              >
                <Phone size={16} /> Call Now
              </a>
              {service.bookingUrl && (
                <a
                  href={service.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="website-real-btn"
                >
                  <Globe size={16} /> Book Online <ExternalLink size={13} />
                </a>
              )}
            </div>

            <div className="provider-stats">
              <div className="stat">
                <div className="stat-value">{service.jobs}</div>
                <div className="stat-label">Jobs Completed</div>
              </div>
              <div className="stat">
                <div className="stat-value">{service.responseRate}</div>
                <div className="stat-label">Response Rate</div>
              </div>
              <div className="stat">
                <div className="stat-value">{service.experience}</div>
                <div className="stat-label">Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showBookingModal && (
        <div className="booking-modal">
          <div className="booking-modal-content">
            <div className="success-icon">✓</div>
            <h3>Booking Confirmed!</h3>
            <p>Your booking has been placed successfully</p>
          </div>
        </div>
      )}
    </div>
  );
}
