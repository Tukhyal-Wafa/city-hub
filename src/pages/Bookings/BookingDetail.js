import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Phone, CreditCard } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import './BookingDetail.css';

const statusSteps = ['Pending', 'Accepted', 'On The Way', 'Completed'];

export default function BookingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { bookings, cancelBooking } = useApp();
  const booking = bookings.find(b => b.id === id);

  if (!booking) return <div className="not-found">Booking not found</div>;

  const currentStepIndex = statusSteps.indexOf(booking.status);
  const canCancel = ['Pending', 'Accepted'].includes(booking.status);

  const statusConfig = {
    Pending: { color: '#FBBF24', bg: '#fef7e0' },
    Accepted: { color: '#60A5FA', bg: '#e8f0fe' },
    Confirmed: { color: '#60A5FA', bg: '#e8f0fe' },
    'On The Way': { color: '#A78BFA', bg: '#f3e8fd' },
    Completed: { color: '#22C55E', bg: '#e6f4ea' },
    Cancelled: { color: '#EF4444', bg: '#fce8e6' },
  };

  const config = statusConfig[booking.status] || statusConfig.Pending;

  return (
    <div className="booking-detail-page">
      <button className="back-btn" onClick={() => navigate('/bookings')}>
        <ArrowLeft size={18} /> Back to Bookings
      </button>

      <div className="booking-detail-container">
        <div className="booking-detail-main">
          {/* Header */}
          <div className="booking-detail-header">
            <div className="booking-provider-info">
              <img src={booking.providerImage} alt={booking.provider} />
              <div>
                <div className="booking-detail-name">{booking.name}</div>
                <div className="booking-detail-provider">{booking.provider}</div>
                <div className="booking-detail-id">Booking ID: {booking.bookingId}</div>
              </div>
            </div>
            <div className="booking-detail-status" style={{ background: config.bg, color: config.color }}>
              {booking.status}
            </div>
          </div>

          {/* Status Tracker */}
          {booking.status !== 'Cancelled' && (
            <div className="status-tracker">
              <h3>Booking Status</h3>
              <div className="status-steps">
                {statusSteps.map((step, i) => {
                  const isCompleted = booking.statusHistory?.includes(step) || i < currentStepIndex;
                  const isCurrent = step === booking.status;
                  return (
                    <div key={step} className={`status-step ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}>
                      <div className="step-dot">
                        {isCompleted ? <CheckCircle size={20} color="#22C55E" /> : <div className="dot-inner" />}
                      </div>
                      <div className="step-label">{step}</div>
                      {i < statusSteps.length - 1 && (
                        <div className={`step-line ${isCompleted ? 'completed' : ''}`} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Booking Info */}
          <div className="booking-info-card">
            <h3>Booking Details</h3>
            <div className="booking-info-grid">
              <div className="info-item">
                <div className="info-label">Booking ID</div>
                <div className="info-value">{booking.bookingId}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Date</div>
                <div className="info-value">{booking.date}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Time</div>
                <div className="info-value">{booking.time}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Address</div>
                <div className="info-value">{booking.address}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Payment Method</div>
                <div className="info-value">{booking.paymentMethod}</div>
              </div>
              <div className="info-item">
                <div className="info-label">Payment Status</div>
                <div className={`info-value payment-status ${booking.paymentStatus?.toLowerCase()}`}>
                  {booking.paymentStatus}
                </div>
              </div>
              <div className="info-item">
                <div className="info-label">Total Amount</div>
                <div className="info-value total-amount">PKR {booking.price?.toLocaleString()}</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="booking-actions">
            <button className="chat-btn" onClick={() => alert('Chat feature coming soon!')}>
              💬 Chat with Provider
            </button>
            {canCancel && (
              <button className="cancel-booking-btn" onClick={() => {
                if (window.confirm('Are you sure you want to cancel this booking?')) {
                  cancelBooking(booking.id);
                  navigate('/bookings');
                }
              }}>
                Cancel Booking
              </button>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="booking-detail-sidebar">
          <div className="provider-contact-card">
            <h3>Provider Contact</h3>
            <div className="provider-contact-info">
              <img src={booking.providerImage} alt={booking.provider} />
              <div>
                <div className="provider-contact-name">{booking.provider}</div>
                <div className="provider-contact-phone">
                  <Phone size={14} />
                  <span>{booking.phone}</span>
                </div>
              </div>
            </div>
            <a href={`tel:${booking.phone}`} className="call-provider-btn">
              <Phone size={16} /> Call Provider ({booking.phone})
            </a>
          </div>

          <div className="payment-summary-card">
            <h3>Payment Summary</h3>
            <div className="payment-row">
              <span>Service Charge</span>
              <span>PKR {booking.price?.toLocaleString()}</span>
            </div>
            <div className="payment-row">
              <span>Platform Fee</span>
              <span>PKR 0</span>
            </div>
            <div className="payment-total">
              <span>Total</span>
              <span>PKR {booking.price?.toLocaleString()}</span>
            </div>
            <div className="payment-method-info">
              <CreditCard size={16} color="#A0A0B0" />
              <span>{booking.paymentMethod}</span>
              <span className={`payment-badge ${booking.paymentStatus?.toLowerCase()}`}>
                {booking.paymentStatus}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
