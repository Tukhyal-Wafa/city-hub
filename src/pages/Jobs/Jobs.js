import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, Search, DollarSign, ExternalLink, RefreshCw } from 'lucide-react';
import { jobs as localJobs } from '../../data/lahoreData';
import './Jobs.css';

const jobTypes = ['All', 'Full-time', 'Part-time', 'Freelance'];
const categories = ['All', 'IT', 'Sales', 'Design', 'Education', 'Delivery'];

// Live job portals for Lahore
const JOB_PORTALS = [
  { name: 'Rozee.pk', url: 'https://www.rozee.pk/job/search/l-lahore', icon: '🔍', desc: "Pakistan's #1 job site", color: '#EF4444' },
  { name: 'Mustakbil', url: 'https://www.mustakbil.com/jobs/search?l=lahore', icon: '💼', desc: 'Top job portal', color: '#60A5FA' },
  { name: 'Indeed PK', url: 'https://pk.indeed.com/jobs?l=Lahore%2C+Punjab', icon: '🌐', desc: 'Global job search', color: '#2164f3' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/jobs/search/?location=Lahore%2C%20Punjab%2C%20Pakistan', icon: '🔗', desc: 'Professional network', color: '#0077b5' },
  { name: 'Glassdoor', url: 'https://www.glassdoor.com/Job/lahore-jobs-SRCH_IL.0,6_IC2783220.htm', icon: '🏢', desc: 'Company reviews + jobs', color: '#0caa41' },
  { name: 'OLX Jobs', url: 'https://www.olx.com.pk/jobs_c1500/', icon: '📋', desc: 'Local classifieds', color: '#FBBF24' },
];

// RSS-to-JSON for Rozee.pk Lahore jobs feed
const ROZEE_RSS = 'https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fwww.rozee.pk%2Fjob%2Frss%2Fl-lahore';

export default function Jobs() {
  const [activeType, setActiveType] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [liveJobs, setLiveJobs] = useState([]);
  const [liveLoading, setLiveLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState('');
  const navigate = useNavigate();

  // Fetch live jobs from Rozee.pk RSS
  useEffect(() => {
    let cancelled = false;
    async function fetchLive() {
      setLiveLoading(true);
      try {
        const res = await fetch(ROZEE_RSS);
        const data = await res.json();
        if (!cancelled && data.status === 'ok' && data.items?.length) {
          const parsed = data.items.slice(0, 12).map((item, i) => ({
            id: `live-${i}`,
            title: item.title?.replace(/\s*-\s*Rozee\.pk.*$/i, '').trim(),
            company: item.author || 'Company on Rozee.pk',
            type: 'Full-time',
            salary: 'See listing',
            salaryMin: 0,
            location: 'Lahore, Pakistan',
            area: 'Lahore',
            posted: new Date(item.pubDate).toLocaleDateString('en-PK', { month: 'short', day: 'numeric' }),
            description: item.description?.replace(/<[^>]+>/g, '').slice(0, 150) + '...',
            requirements: [],
            skills: [],
            category: 'IT',
            image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400',
            applyUrl: item.link,
            source: 'Rozee.pk',
            isLive: true,
          }));
          if (!cancelled) {
            setLiveJobs(parsed);
            setLastUpdated(new Date().toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' }));
          }
        }
      } catch {
        // Silently fail — show local jobs
      } finally {
        if (!cancelled) setLiveLoading(false);
      }
    }
    fetchLive();
    const interval = setInterval(fetchLive, 15 * 60 * 1000);
    return () => { cancelled = true; clearInterval(interval); };
  }, []);

  // Combine live + local jobs
  const allJobs = [...liveJobs, ...localJobs];

  const filtered = allJobs.filter(j => {
    const matchType = activeType === 'All' || j.type === activeType;
    const matchCat = activeCategory === 'All' || j.category === activeCategory;
    const matchSearch = !searchQuery ||
      j.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.company?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.area?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchCat && matchSearch;
  });

  const typeColors = {
    'Full-time': { bg: 'rgba(252,163,17,0.12)', color: '#D4AF37' },
    'Part-time':  { bg: 'rgba(34,197,94,0.12)',  color: '#22c55e' },
    'Freelance':  { bg: 'rgba(167,139,250,0.12)', color: '#a78bfa' },
  };

  return (
    <div className="jobs-page">
      <div className="page-header">
        <div className="jobs-header-row">
          <div>
            <h1>Jobs in Lahore</h1>
            <p>Live listings from Rozee.pk + curated local opportunities</p>
          </div>
          <div className="jobs-live-badge">
            <span className="live-dot" />
            <span>Live</span>
            {lastUpdated && <span className="updated-time">· Updated {lastUpdated}</span>}
          </div>
        </div>
      </div>

      {/* Job Portals */}
      <div className="job-portals-grid">
        {JOB_PORTALS.map(portal => (
          <a key={portal.name} href={portal.url} target="_blank" rel="noopener noreferrer" className="job-portal-card">
            <span className="portal-icon">{portal.icon}</span>
            <div className="portal-info">
              <div className="portal-name">{portal.name}</div>
              <div className="portal-desc">{portal.desc}</div>
            </div>
            <ExternalLink size={13} color="#D4AF37" />
          </a>
        ))}
      </div>

      {/* Search */}
      <div className="jobs-search-row">
        <div className="search-bar">
          <Search size={18} color="#606070" />
          <input
            type="text"
            placeholder="Search jobs, companies, skills..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Filters */}
      <div className="jobs-filters">
        <div className="filter-group">
          <span className="filter-label">Type:</span>
          {jobTypes.map(t => (
            <button key={t} className={`filter-pill ${activeType === t ? 'active' : ''}`} onClick={() => setActiveType(t)}>{t}</button>
          ))}
        </div>
        <div className="filter-group">
          <span className="filter-label">Category:</span>
          {categories.map(c => (
            <button key={c} className={`filter-pill ${activeCategory === c ? 'active' : ''}`} onClick={() => setActiveCategory(c)}>{c}</button>
          ))}
        </div>
      </div>

      <div className="jobs-count-row">
        <span className="jobs-count">{filtered.length} jobs found</span>
        {liveLoading && (
          <span className="loading-live">
            <RefreshCw size={13} className="spin" /> Fetching live jobs...
          </span>
        )}
      </div>

      {/* Jobs List */}
      <div className="jobs-list">
        {filtered.map(job => (
          <div key={job.id} className={`job-card ${job.isLive ? 'live-job' : ''}`} onClick={() => !job.isLive && navigate(`/jobs/${job.id}`)}>
            <div className="job-card-img">
              <img src={job.image} alt={job.company} />
              {job.isLive && <span className="live-badge">🔴 Live</span>}
            </div>
            <div className="job-card-body">
              <div className="job-title">{job.title}</div>
              <div className="job-company-row">
                <span className="job-company">{job.company}</span>
                {job.source && <span className="job-source">{job.source}</span>}
              </div>
              <div className="job-meta">
                <div className="job-meta-item"><MapPin size={12} /><span>{job.area}</span></div>
                <div className="job-meta-item"><DollarSign size={12} /><span>{job.salary}</span></div>
                <div className="job-meta-item"><Clock size={12} /><span>{job.posted}</span></div>
              </div>
              {job.skills?.length > 0 && (
                <div className="job-skills">
                  {job.skills.slice(0, 3).map(s => <span key={s} className="skill-tag">{s}</span>)}
                </div>
              )}
            </div>
            <div className="job-card-right">
              <span className="job-type-badge" style={{ background: typeColors[job.type]?.bg || '#f0f0f0', color: typeColors[job.type]?.color || '#A0A0B0' }}>
                {job.type}
              </span>
              {job.applyUrl ? (
                <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="apply-btn-link" onClick={e => e.stopPropagation()}>
                  Apply <ExternalLink size={12} />
                </a>
              ) : (
                <button className="apply-btn" onClick={e => { e.stopPropagation(); navigate(`/jobs/${job.id}`); }}>
                  View
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && !liveLoading && (
        <div className="no-results">
          <div className="no-results-icon">💼</div>
          <h3>No jobs found</h3>
          <p>Try different filters or browse live portals above</p>
        </div>
      )}
    </div>
  );
}
