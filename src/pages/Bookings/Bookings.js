import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, XCircle, ChevronRight } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import './Bookings.css';

const statusConfig = {
  Pending: { color: '#FBBF24', bg: '#fef7e0', icon: Clock },
  Accepted: { color: '#60A5FA', bg: '#e8f0fe', icon: CheckCircle },
  Confirmed: { color: '#60A5FA', bg: '#e8f0fe', icon: CheckCircle },
  'On The Way': { color: '#A78BFA', bg: '#f3e8fd', icon: Clock },
  Completed: { color: '#22C55E', bg: '#e6f4ea', icon: CheckCircle },
  Cancelled: { color: '#EF4444', bg: '#fce8e6', icon: XCircle },
};

export default function Bookings() {
  const [activeTab, setActiveTab] = useState('All');
  const { bookings } = useApp();
  const navigate = useNavigate();

  const tabs = ['All', 'Active', 'Completed', 'Cancelled'];

  const filtered = bookings.filter(b => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Active') return ['Pending', 'Accepted', 'Confirmed', 'On The Way'].includes(b.status);
    if (activeTab === 'Completed') return b.status === 'Completed';
    if (activeTab === 'Cancelled') return b.status === 'Cancelled';
    return true;
  });

  return (
    <div className="bookings-page">
      <div className="page-header">
        <h1>My Bookings</h1>
        <p>Track all your bookings in one place</p>
      </div>

      <div className="bookings-tabs">
        {tabs.map(tab => (
          <button
            key={tab}
            className={`booking-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
            <span className="tab-count">
              {tab === 'All' ? bookings.length :
               tab === 'Active' ? bookings.filter(b => ['Pending', 'Accepted', 'Confirmed', 'On The Way'].includes(b.status)).length :
               bookings.filter(b => b.status === tab).length}
            </span>
          </button>
        ))}
      </div>

      <div className="bookings-list">
        {filtered.map(booking => {
          const config = statusConfig[booking.status] || statusConfig.Pending;
          const StatusIcon = config.icon;
          return (
            <div key={booking.id} className="booking-card" onClick={() => navigate(`/bookings/${booking.id}`)}>
              <div className="booking-card-img">
                <img src={booking.providerImage} alt={booking.provider} />
              </div>
              <div className="booking-card-body">
                <div className="booking-name">{booking.name}</div>
                <div className="booking-provider">{booking.provider}</div>
                <div className="booking-date">
                  <Clock size={13} color="#A0A0B0" />
                  <span>{booking.date}</span>
                </div>
              </div>
              <div className="booking-card-right">
                <div
                  className="booking-status"
                  style={{ background: config.bg, color: config.color }}
                >
                  <StatusIcon size={13} />
                  <span>{booking.status}</span>
                </div>
                <div className="booking-price">PKR {booking.price?.toLocaleString()}</div>
                <button className="view-details-btn">
                  View Details <ChevronRight size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="no-bookings">
          <div className="no-bookings-icon">📦</div>
          <h3>No bookings found</h3>
          <p>Your {activeTab.toLowerCase()} bookings will appear here</p>
          <button className="explore-btn" onClick={() => navigate('/explore')}>
            Explore Services
          </button>
        </div>
      )}
    </div>
  );
}
