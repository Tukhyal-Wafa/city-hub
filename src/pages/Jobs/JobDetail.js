import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Clock, DollarSign, ArrowLeft, CheckCircle, ExternalLink } from 'lucide-react';
import { jobs } from '../../data/lahoreData';
import './JobDetail.css';

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find(j => j.id === parseInt(id));
  const [applied, setApplied] = useState(false);

  if (!job) return <div className="not-found">Job not found</div>;

  const typeColors = { 'Full-time': '#e8f0fe', 'Part-time': '#e6f4ea', 'Freelance': '#f3e8fd' };
  const typeTextColors = { 'Full-time': '#60A5FA', 'Part-time': '#22C55E', 'Freelance': '#A78BFA' };

  return (
    <div className="job-detail-page">
      <button className="back-btn" onClick={() => navigate('/jobs')}>
        <ArrowLeft size={18} /> Back to Jobs
      </button>

      <div className="job-detail-container">
        <div className="job-detail-main">
          <div className="job-detail-header">
            <div className="job-company-img">
              <img src={job.image} alt={job.company} />
            </div>
            <div className="job-detail-info">
              <h1 className="job-detail-title">{job.title}</h1>
              <div className="job-detail-company">{job.company}</div>
              <div className="job-detail-meta">
                <div className="meta-item">
                  <MapPin size={15} color="#A0A0B0" />
                  <span>{job.location}</span>
                </div>
                <div className="meta-item">
                  <DollarSign size={15} color="#A0A0B0" />
                  <span>{job.salary}</span>
                </div>
                <div className="meta-item">
                  <Clock size={15} color="#A0A0B0" />
                  <span>Posted {job.posted}</span>
                </div>
              </div>
              <span
                className="job-type-badge"
                style={{ background: typeColors[job.type], color: typeTextColors[job.type] }}
              >
                {job.type}
              </span>
            </div>
          </div>

          <div className="job-section">
            <h3>Job Description</h3>
            <p>{job.description}</p>
          </div>

          <div className="job-section">
            <h3>Requirements</h3>
            <ul className="requirements-list">
              {job.requirements.map((req, i) => (
                <li key={i}>
                  <CheckCircle size={16} color="#22C55E" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="job-section">
            <h3>Skills Required</h3>
            <div className="skills-list">
              {job.skills.map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="job-detail-sidebar">
          <div className="apply-card">
            <div className="apply-salary">
              <div className="salary-label">Salary</div>
              <div className="salary-value">{job.salary}</div>
            </div>
            <div className="apply-details">
              <div className="apply-detail-row">
                <span>Job Type</span>
                <span className="detail-value">{job.type}</span>
              </div>
              <div className="apply-detail-row">
                <span>Location</span>
                <span className="detail-value">{job.area}</span>
              </div>
              <div className="apply-detail-row">
                <span>Category</span>
                <span className="detail-value">{job.category}</span>
              </div>
            </div>
            {applied ? (
              <div className="applied-success">
                <CheckCircle size={20} color="#22C55E" />
                <span>Redirecting to job site...</span>
              </div>
            ) : (
              <div className="apply-actions">
                {job.applyUrl ? (
                  <a
                    href={job.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apply-now-link"
                    onClick={() => setApplied(true)}
                  >
                    Apply Now on {job.source || 'Job Site'} <ExternalLink size={16} />
                  </a>
                ) : (
                  <button className="apply-now-btn" onClick={() => setApplied(true)}>
                    Apply Now
                  </button>
                )}
              </div>
            )}
            {job.liveCount && (
              <div className="live-jobs-info">
                🔴 <strong>{job.liveCount}</strong> currently live on {job.source}
              </div>
            )}
            <a
              href="https://www.rozee.pk/job/search/l-lahore"
              target="_blank"
              rel="noopener noreferrer"
              className="more-jobs-btn"
            >
              Browse All Lahore Jobs on Rozee.pk <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
