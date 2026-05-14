const fs = require("fs");
const css = `
/* ═══════════════════════════════════════════
   HOME PAGE — Dashboard Inspired Design
   ═══════════════════════════════════════════ */

/* Layout */
.home-page { display:flex; gap:20px; align-items:flex-start; }
.home-main { flex:1; min-width:0; display:flex; flex-direction:column; gap:18px; }
.home-sidebar { width:280px; min-width:280px; display:flex; flex-direction:column; gap:14px; flex-shrink:0; }

/* Hero Banner */
.hero-banner { background:#0A0A1A; border-radius:20px; overflow:hidden; display:flex; min-height:220px; position:relative; box-shadow:0 8px 32px rgba(4,2,32,0.2); }
.hero-content { padding:28px 32px; flex:1; display:flex; flex-direction:column; justify-content:center; gap:12px; position:relative; z-index:2; }
.hero-eyebrow { display:flex; align-items:center; gap:8px; font-size:11px; font-weight:700; color:#FCA311; text-transform:uppercase; letter-spacing:1px; }
.hero-dot { width:7px; height:7px; background:#22c55e; border-radius:50%; animation:heroDotPulse 2s ease-in-out infinite; }
@keyframes heroDotPulse { 0%,100%{transform:scale(1);opacity:1;} 50%{transform:scale(1.5);opacity:0.6;} }
.hero-content h1 { font-size:28px; font-weight:900; color:#FFFFFF; margin:0; line-height:1.2; letter-spacing:-0.5px; }
.hero-highlight { display:inline-block; }
.hero-content > p { color:rgba(255,255,255,0.55); font-size:14px; margin:0; }
.hero-widgets { display:flex; gap:10px; }
.weather-widget,.air-widget { display:flex; align-items:center; gap:10px; background:rgba(255,255,255,0.07); border-radius:12px; padding:10px 14px; border:1px solid rgba(255,255,255,0.1); backdrop-filter:blur(8px); transition:background 0.2s; }
.weather-widget:hover,.air-widget:hover { background:rgba(255,255,255,0.1); }
.weather-temp { font-size:18px; font-weight:800; color:#FFFFFF; }
.weather-sub { font-size:11px; color:rgba(255,255,255,0.5); }
.air-quality { font-size:13px; font-weight:700; color:#FFFFFF; }
.air-good { font-size:11px; color:#22c55e; font-weight:700; }
.hero-cta-row { display:flex; gap:10px; margin-top:4px; }
.hero-cta-primary { display:flex; align-items:center; gap:6px; background:linear-gradient(135deg,#FCA311,#f97316); color:#040220; border:none; border-radius:12px; padding:11px 22px; font-size:14px; font-weight:800; cursor:pointer; transition:all 0.2s; box-shadow:0 4px 16px rgba(252,163,17,0.35); }
.hero-cta-primary:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(252,163,17,0.45); }
.hero-cta-secondary { background:rgba(255,255,255,0.1); border:1.5px solid rgba(255,255,255,0.2); color:#FFFFFF; border-radius:12px; padding:11px 20px; font-size:14px; font-weight:600; cursor:pointer; transition:all 0.2s; backdrop-filter:blur(4px); }
.hero-cta-secondary:hover { background:rgba(255,255,255,0.15); }
.hero-image { width:320px; position:relative; overflow:hidden; }
.hero-image img { width:100%; height:100%; object-fit:cover; transition:transform 0.6s ease; filter:brightness(0.7); }
.hero-banner:hover .hero-image img { transform:scale(1.04); }
.hero-overlay { position:absolute; inset:0; background:linear-gradient(to right,#0A0A1A 0%,transparent 60%); }
.hero-badge { position:absolute; bottom:14px; left:14px; background:rgba(255,255,255,0.12); backdrop-filter:blur(8px); border-radius:20px; padding:5px 12px; font-size:12px; font-weight:600; color:#FFFFFF; display:flex; align-items:center; gap:5px; border:1px solid rgba(255,255,255,0.15); }
.hero-float-card { position:absolute; background:rgba(255,255,255,0.12); backdrop-filter:blur(12px); border-radius:12px; padding:7px 13px; font-size:12px; font-weight:700; color:#FFFFFF; display:flex; align-items:center; gap:6px; box-shadow:0 4px 16px rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.15); animation:floatBob 3.5s ease-in-out infinite; }
.hfc-1 { top:18px; right:14px; animation-delay:0s; }
.hfc-2 { top:60px; right:14px; animation-delay:1.2s; }

/* Marquee */
.marquee-bar { background:#FFFFFF; border-radius:14px; padding:10px 18px; display:flex; align-items:center; gap:14px; box-shadow:0 1px 4px rgba(4,2,32,0.06); overflow:hidden; border:1px solid #F0F0F0; }
.marquee-label { font-size:11px; font-weight:800; color:#FCA311; white-space:nowrap; flex-shrink:0; text-transform:uppercase; letter-spacing:0.5px; }
.marquee-overflow { flex:1; overflow:hidden; }
.marquee-item { display:inline-block; font-size:13px; font-weight:500; color:#6b7280; padding:0 18px; cursor:pointer; transition:color 0.2s; white-space:nowrap; }
.marquee-item:hover { color:#FCA311; }

/* Weather Card */
.weather-card { background:linear-gradient(145deg,#0A0A1A,#100F34); border-radius:18px; padding:20px; color:#fff; box-shadow:0 4px 20px rgba(4,2,32,0.2); border:1px solid rgba(252,163,17,0.12); }
.weather-loading { display:flex; align-items:center; gap:10px; color:rgba(255,255,255,0.5); font-size:13px; padding:10px 0; }
.weather-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; }
.weather-location { display:flex; align-items:center; gap:5px; font-size:12px; font-weight:700; color:#FCA311; }
.weather-updated { font-size:10px; color:rgba(255,255,255,0.35); }
.weather-main { display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; gap:12px; }
.weather-temp-block { display:flex; align-items:center; gap:12px; }
.weather-emoji { font-size:38px; line-height:1; }
.weather-temp { font-size:40px; font-weight:900; color:#FFFFFF; line-height:1; letter-spacing:-1px; }
.weather-condition { font-size:13px; color:rgba(255,255,255,0.55); margin-top:3px; }
.weather-details { display:flex; flex-direction:column; gap:7px; }
.weather-detail-item { display:flex; align-items:center; gap:7px; font-size:12px; color:rgba(255,255,255,0.65); white-space:nowrap; }
.aqi-bar { border-top:1px solid rgba(255,255,255,0.08); padding-top:14px; }
.aqi-label { display:flex; align-items:center; justify-content:space-between; margin-bottom:7px; font-size:12px; color:rgba(255,255,255,0.5); }
.aqi-badge { font-size:11px; font-weight:700; padding:2px 10px; border-radius:10px; }
.aqi-track { height:5px; background:rgba(255,255,255,0.1); border-radius:3px; overflow:hidden; margin-bottom:6px; }
.aqi-fill { height:100%; border-radius:3px; transition:width 1s ease; }
.aqi-sub { font-size:10px; color:rgba(255,255,255,0.3); }

/* Stats Row — DARK CARDS like dashboard */
.stats-row { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; }
.stat-card { background:#0A0A1A; border-radius:16px; padding:18px 16px; text-align:center; border:1px solid rgba(255,255,255,0.06); transition:transform 0.25s ease,box-shadow 0.25s ease; position:relative; overflow:hidden; cursor:default; }
.stat-card::after { content:'; position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,rgba(252,163,17,0.5),transparent); opacity:0; transition:opacity 0.3s; }
.stat-card:hover { transform:translateY(-4px); box-shadow:0 12px 32px rgba(4,2,32,0.25); }
.stat-card:hover::after { opacity:1; }
.stat-card-icon { width:44px; height:44px; border-radius:12px; display:flex; align-items:center; justify-content:center; margin:0 auto 12px; }
.stat-card-value { font-size:28px; font-weight:900; line-height:1; margin-bottom:5px; color:#FFFFFF; letter-spacing:-0.5px; }
.stat-card-label { font-size:11px; color:rgba(255,255,255,0.4); font-weight:500; }

/* Sections */
.section { background:#FFFFFF; border-radius:18px; padding:20px; box-shadow:0 1px 4px rgba(4,2,32,0.06); border:1px solid #F0F0F0; }
.section-title { font-size:17px; font-weight:800; color:#040220; margin:0 0 4px; letter-spacing:-0.2px; }
.section-sub { font-size:13px; color:#6b7280; margin:0; }
.section-header { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:14px; }
.view-all-btn { display:flex; align-items:center; gap:5px; background:rgba(252,163,17,0.1); border:none; color:#FCA311; font-size:12px; font-weight:700; cursor:pointer; padding:6px 12px; border-radius:8px; white-space:nowrap; transition:all 0.2s; }
.view-all-btn:hover { background:#FCA311; color:#040220; }

/* Quick Access */
.quick-access-grid { display:grid; grid-template-columns:repeat(6,1fr); gap:10px; margin-top:14px; }
.quick-card { display:flex; flex-direction:column; align-items:center; gap:8px; background:#FAFAFA; border:1.5px solid #F0F0F0; border-radius:16px; padding:16px 8px; cursor:pointer; transition:all 0.25s cubic-bezier(0.22,1,0.36,1); }
.quick-card:hover { border-color:#FCA311; background:#FFFBF2; box-shadow:0 8px 24px rgba(252,163,17,0.15); transform:translateY(-5px) scale(1.02); }
.quick-icon { width:48px; height:48px; border-radius:14px; display:flex; align-items:center; justify-content:center; transition:transform 0.3s ease; }
.quick-card:hover .quick-icon { transform:scale(1.12) rotate(-6deg); }
.quick-label { font-size:12px; font-weight:700; color:#040220; }
.quick-sub { font-size:10px; color:#6b7280; }

/* Trending */
.trending-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; }
.trending-card { border-radius:16px; overflow:hidden; border:1px solid #F0F0F0; cursor:pointer; background:#FFFFFF; transition:all 0.25s; }
.trending-card:hover { box-shadow:0 8px 24px rgba(4,2,32,0.1); transform:translateY(-3px); border-color:#FCA311; }
.trending-img { position:relative; height:130px; }
.trending-img img { width:100%; height:100%; object-fit:cover; transition:transform 0.5s ease; }
.trending-card:hover .trending-img img { transform:scale(1.06); }
.trending-type { position:absolute; top:8px; left:8px; background:rgba(4,2,32,0.7); color:#fff; font-size:10px; font-weight:700; padding:3px 9px; border-radius:8px; backdrop-filter:blur(4px); }
.trending-info { padding:11px; }
.trending-name { font-size:13px; font-weight:700; color:#040220; margin-bottom:4px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.trending-meta { display:flex; align-items:center; justify-content:space-between; margin-bottom:4px; }
.trending-area { font-size:11px; color:#6b7280; }
.trending-rating { display:flex; align-items:center; gap:3px; font-size:11px; font-weight:700; color:#040220; }
.trending-price { font-size:12px; font-weight:800; color:#FCA311; }

/* Categories */
.categories-row { display:flex; gap:8px; flex-wrap:wrap; margin-top:12px; }
.cat-chip { display:flex; align-items:center; gap:7px; padding:9px 18px; border-radius:22px; border:none; cursor:pointer; transition:all 0.25s ease; background:#F5F5F5; }
.cat-chip:hover { transform:translateY(-3px); box-shadow:0 6px 16px rgba(4,2,32,0.1); background:#FCA311; }
.cat-chip:hover .cat-label { color:#040220; }
.cat-chip:hover .cat-count { color:#040220; }
.cat-emoji { font-size:17px; }
.cat-label { font-size:12px; font-weight:700; color:#040220; }
.cat-count { font-size:10px; color:#6b7280; }

/* Explore tabs */
.explore-tabs { display:flex; gap:4px; margin-bottom:12px; flex-wrap:wrap; }
.explore-tab { padding:6px 14px; border-radius:18px; border:1.5px solid #F0F0F0; background:none; font-size:12px; color:#6b7280; cursor:pointer; transition:all 0.2s; font-weight:500; }
.explore-tab.active,.explore-tab:hover { background:#FCA311; color:#040220; border-color:#FCA311; font-weight:700; }

/* Map teaser */
.map-teaser { position:relative; height:190px; border-radius:16px; overflow:hidden; background:linear-gradient(135deg,#0A0A1A 0%,#100F34 100%); cursor:pointer; transition:transform 0.3s ease; }
.map-teaser:hover { transform:scale(1.01); }
.map-bg-grid { position:absolute; inset:0; background-image:linear-gradient(rgba(252,163,17,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(252,163,17,0.06) 1px,transparent 1px); background-size:28px 28px; animation:gridScroll 8s linear infinite; }
@keyframes gridScroll { from{background-position:0 0;} to{background-position:28px 28px;} }
.map-city-label { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); font-size:22px; font-weight:900; color:rgba(252,163,17,0.12); letter-spacing:3px; text-transform:uppercase; pointer-events:none; }
.map-overlay-btn { position:absolute; bottom:14px; right:14px; background:#FCA311; border-radius:20px; padding:8px 18px; font-size:13px; font-weight:800; color:#040220; display:flex; align-items:center; gap:6px; box-shadow:0 4px 14px rgba(252,163,17,0.4); transition:all 0.2s; }
.map-teaser:hover .map-overlay-btn { background:#e8940a; transform:scale(1.03); }
.map-pins { position:absolute; inset:0; }
.map-pin { position:absolute; display:flex; flex-direction:column; align-items:center; gap:3px; animation:pinBounce 2s ease-in-out infinite; }
@keyframes pinBounce { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-6px);} }
.pin-dot { width:12px; height:12px; border-radius:50%; border:2.5px solid #fff; box-shadow:0 2px 6px rgba(0,0,0,0.3); position:relative; z-index:2; }
.pin-ring { position:absolute; width:26px; height:26px; border-radius:50%; border:2px solid; opacity:0.4; animation:pinRingExpand 2s ease-out infinite; }
@keyframes pinRingExpand { 0%{transform:scale(0.5);opacity:0.6;} 100%{transform:scale(1.8);opacity:0;} }
.map-pin span { background:rgba(255,255,255,0.95); font-size:10px; font-weight:700; padding:2px 7px; border-radius:5px; color:#040220; white-space:nowrap; }

/* News + Events */
.news-events-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
.widget-header { display:flex; align-items:center; gap:8px; font-size:12px; font-weight:800; color:#040220; margin-bottom:12px; text-transform:uppercase; letter-spacing:0.5px; }
.widget-source { display:flex; align-items:center; gap:3px; margin-left:auto; font-size:10px; font-weight:700; color:#FCA311; text-decoration:none; text-transform:none; letter-spacing:0; }
.news-widget,.events-widget { background:#FFFFFF; border-radius:16px; padding:16px; box-shadow:0 1px 4px rgba(4,2,32,0.06); border:1px solid #F0F0F0; }
.news-skeleton { margin-bottom:12px; }
.news-list { display:flex; flex-direction:column; }
.news-item { display:flex; align-items:flex-start; gap:10px; padding:9px 6px; border-bottom:1px solid #F8F8F8; text-decoration:none; transition:background 0.2s; border-radius:8px; }
.news-item:last-child { border-bottom:none; }
.news-item:hover { background:#FFFBF2; }
.news-dot { width:6px; height:6px; min-width:6px; background:#FCA311; border-radius:50%; margin-top:6px; flex-shrink:0; }
.news-content { flex:1; min-width:0; }
.news-title { font-size:12px; font-weight:600; color:#040220; line-height:1.4; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; margin-bottom:3px; }
.news-item:hover .news-title { color:#FCA311; }
.news-meta { display:flex; align-items:center; gap:8px; }
.news-source { font-size:10px; font-weight:700; color:#FCA311; }
.news-time { font-size:10px; color:#b0b7c3; }
.events-list { display:flex; flex-direction:column; gap:8px; }
.event-item { display:flex; align-items:center; gap:10px; padding:9px 10px; background:#F8F8F8; border-radius:10px; text-decoration:none; transition:all 0.2s; border:1px solid transparent; }
.event-item:hover { background:#FFFBF2; border-color:rgba(252,163,17,0.3); transform:translateX(3px); }
.event-cat { font-size:18px; flex-shrink:0; line-height:1; }
.event-info { flex:1; min-width:0; }
.event-title { font-size:12px; font-weight:700; color:#040220; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-bottom:3px; }
.event-meta { display:flex; flex-direction:column; gap:1px; }
.event-meta span { font-size:10px; color:#6b7280; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

/* Emergency Card */
.emergency-card { background:#FFFFFF; border-radius:16px; overflow:hidden; box-shadow:0 4px 20px rgba(229,62,62,0.1); border:1px solid rgba(229,62,62,0.15); width:100%; box-sizing:border-box; display:block; }
.emergency-header { background:linear-gradient(135deg,#b91c1c 0%,#e53e3e 100%); padding:16px 20px; display:flex; align-items:center; gap:12px; width:100%; box-sizing:border-box; }
.emergency-header > div,.emg-header-text { flex:1; min-width:0; }
.emergency-icon-wrap { width:38px; height:38px; min-width:38px; background:rgba(255,255,255,0.2); border-radius:10px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.emergency-title { font-size:15px; font-weight:800; color:#FFFFFF; letter-spacing:0.2px; white-space:nowrap; }
.emergency-sub { font-size:11px; color:rgba(255,255,255,0.75); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.emergency-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; padding:14px; width:100%; box-sizing:border-box; }
.emergency-btn { display:flex; align-items:center; gap:10px; padding:12px 14px; border-radius:12px; border:1.5px solid #F0F0F0; cursor:pointer; transition:all 0.2s ease; width:100%; box-sizing:border-box; text-decoration:none; background:#FAFAFA; }
.emergency-btn:hover { border-color:#e53e3e; background:#fff5f5; transform:translateY(-2px); box-shadow:0 4px 12px rgba(229,62,62,0.12); }
.emg-icon { font-size:26px; line-height:1; flex-shrink:0; }
.emg-text { flex:1; min-width:0; }
.emg-label { font-size:12px; font-weight:700; color:#040220; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.emg-num { font-size:10px; color:#6b7280; display:block; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.emg-action { flex-shrink:0; background:#e53e3e; color:#fff; border:none; border-radius:6px; padding:5px 10px; font-size:11px; font-weight:700; cursor:pointer; white-space:nowrap; text-decoration:none; display:flex; align-items:center; justify-content:center; min-width:40px; }
.emg-action.blue { background:#1a73e8; }
.emg-action.green { background:#22c55e; }
.emg-action.purple { background:#9c27b0; }
.emergency-full-btn { width:100%; background:#fff5f5; border:none; border-top:1px solid rgba(229,62,62,0.1); color:#e53e3e; padding:11px 16px; font-size:12px; font-weight:700; cursor:pointer; transition:background 0.2s; box-sizing:border-box; text-align:center; display:block; white-space:normal; word-break:break-word; line-height:1.4; }
.emergency-full-btn:hover { background:#fce8e6; }

/* Sidebar sections */
.sidebar-section { background:#FFFFFF; border-radius:16px; padding:14px; box-shadow:0 1px 4px rgba(4,2,32,0.06); border:1px solid #F0F0F0; width:100%; box-sizing:border-box; }
.sidebar-section-title { font-size:12px; font-weight:800; color:#040220; margin:0 0 10px; text-transform:uppercase; letter-spacing:0.5px; }
.sidebar-section-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; }
.view-all-sm { background:none; border:none; color:#FCA311; font-size:11px; cursor:pointer; font-weight:700; }
.recommended-list { display:flex; flex-direction:column; gap:6px; }
.rec-item { display:flex; align-items:center; gap:10px; cursor:pointer; padding:8px; border-radius:10px; transition:background 0.2s,transform 0.2s; min-width:0; }
.rec-item:hover { background:#F8F8F8; transform:translateX(3px); }
.rec-icon { width:32px; height:32px; min-width:32px; border-radius:9px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.rec-info { flex:1; min-width:0; overflow:hidden; }
.rec-name { font-size:12px; font-weight:700; color:#040220; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.rec-sub { font-size:10px; color:#6b7280; }
.recent-list { display:flex; flex-direction:column; gap:8px; }
.recent-item { display:flex; align-items:center; gap:10px; padding:4px; border-radius:8px; transition:background 0.2s; cursor:pointer; min-width:0; }
.recent-item:hover { background:#F8F8F8; }
.recent-item img { width:44px; height:44px; min-width:44px; border-radius:8px; object-fit:cover; flex-shrink:0; transition:transform 0.3s ease; }
.recent-item:hover img { transform:scale(1.05); }
.recent-info { flex:1; min-width:0; }
.recent-name { font-size:12px; font-weight:700; color:#040220; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.recent-type { font-size:10px; color:#6b7280; }
.recent-price { font-size:11px; font-weight:700; color:#FCA311; }

/* Trending widget */
.trending-widget { background:#FFFFFF; border-radius:16px; padding:14px; box-shadow:0 1px 4px rgba(4,2,32,0.06); border:1px solid #F0F0F0; width:100%; box-sizing:border-box; }
.tw-header { display:flex; align-items:center; gap:8px; font-size:12px; font-weight:800; color:#040220; margin-bottom:12px; text-transform:uppercase; letter-spacing:0.5px; }
.tw-item { display:flex; align-items:center; gap:8px; margin-bottom:8px; cursor:pointer; padding:4px; border-radius:6px; transition:background 0.2s; min-width:0; }
.tw-item:hover { background:#F8F8F8; }
.tw-rank { font-size:11px; font-weight:800; color:#FCA311; width:18px; flex-shrink:0; }
.tw-name { font-size:12px; font-weight:600; color:#040220; flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; min-width:0; }
.tw-bar { width:50px; height:4px; background:#F0F0F0; border-radius:2px; overflow:hidden; flex-shrink:0; }
.tw-bar-fill { height:100%; background:linear-gradient(90deg,#FCA311,#f97316); border-radius:2px; }
`;
fs.writeFileSync("src/pages/Home/Home.css", css);
console.log("Home.css written:", css.split("\n").length, "lines");
// fix
