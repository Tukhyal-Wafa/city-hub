import React from "react";
import { Phone, MapPin, Navigation, Globe, ExternalLink } from "lucide-react";
import { emergencyContacts } from "../../data/lahoreData";
import "./Emergency.css";

export default function Emergency() {
  return (
    <div className="emergency-page">
      <div className="emergency-header">
        <h1>🚨Emergency Help</h1>
        <p>Real emergency contacts for Lahore — tap to call instantly</p>
      </div>

      <div className="emergency-grid">
        {/* Ambulance */}
        <div className="emergency-section">
          <div className="section-header">
            <span className="section-icon">🚑</span>
            <h2>Ambulance Services</h2>
          </div>
          <div className="emergency-cards">
            {emergencyContacts.ambulance.map((contact, i) => (
              <div key={i} className="emergency-card">
                <div className="emergency-card-header">
                  <div className="emergency-card-name">{contact.name}</div>
                  <span className="available-badge">{contact.available}</span>
                </div>
                <p className="emergency-card-desc">{contact.description}</p>
                <div className="emergency-card-actions">
                  <a href={`tel:${contact.number}`} className="call-btn">
                    <Phone size={16} /> Call {contact.number}
                  </a>
                  {contact.website && (
                    <a
                      href={contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="web-btn"
                    >
                      <Globe size={14} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Police */}
        <div className="emergency-section">
          <div className="section-header">
            <span className="section-icon">👮</span>
            <h2>Police & Security</h2>
          </div>
          <div className="emergency-cards">
            {emergencyContacts.police.map((contact, i) => (
              <div key={i} className="emergency-card">
                <div className="emergency-card-header">
                  <div className="emergency-card-name">{contact.name}</div>
                  <span className="available-badge">{contact.available}</span>
                </div>
                <p className="emergency-card-desc">{contact.description}</p>
                <div className="emergency-card-actions">
                  <a href={`tel:${contact.number}`} className="call-btn police">
                    <Phone size={16} /> Call {contact.number}
                  </a>
                  {contact.website && (
                    <a
                      href={contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="web-btn"
                    >
                      <Globe size={14} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hospitals */}
        <div className="emergency-section">
          <div className="section-header">
            <span className="section-icon">🏥</span>
            <h2>Nearby Hospitals</h2>
          </div>
          <div className="hospital-list">
            {emergencyContacts.hospitals.map((hospital, i) => (
              <div key={i} className="hospital-card">
                <div className="hospital-info">
                  <div className="hospital-name">{hospital.name}</div>
                  <div className="hospital-address">
                    <MapPin size={13} color="#A0A0B0" />
                    <span>{hospital.address}</span>
                  </div>
                  <div className="hospital-distance">
                    <Navigation size={13} color="#D4AF37" />
                    <span>{hospital.distance}</span>
                  </div>
                </div>
                <div className="hospital-actions">
                  <a href={`tel:${hospital.phone}`} className="call-btn small">
                    <Phone size={14} /> Call
                  </a>
                  <a
                    href={hospital.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="directions-btn"
                  >
                    <Navigation size={14} /> Directions
                  </a>
                  {hospital.website && (
                    <a
                      href={hospital.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="web-btn"
                    >
                      <Globe size={14} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Blood Donors */}
        <div className="emergency-section">
          <div className="section-header">
            <span className="section-icon">🩸</span>
            <h2>Blood Banks</h2>
          </div>
          <div className="emergency-cards">
            {emergencyContacts.bloodDonors.map((contact, i) => (
              <div key={i} className="emergency-card">
                <div className="emergency-card-header">
                  <div className="emergency-card-name">{contact.name}</div>
                  <span className="type-badge">{contact.type}</span>
                </div>
                <div className="emergency-card-actions">
                  <a href={`tel:${contact.number}`} className="call-btn blood">
                    <Phone size={16} /> Call {contact.number}
                  </a>
                  {contact.website && (
                    <a
                      href={contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="web-btn"
                    >
                      <Globe size={14} /> Website <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="emergency-tips">
        <h3>⚠️ Emergency Tips</h3>
        <ul>
          <li>Stay calm and speak clearly when calling emergency services</li>
          <li>Provide your exact location and describe the emergency</li>
          <li>Rescue 1122 is FREE — available 24/7 across Punjab</li>
          <li>Edhi Foundation ambulance: dial 115 anytime</li>
          <li>Keep emergency numbers saved in your phone</li>
        </ul>
      </div>
    </div>
  );
}
