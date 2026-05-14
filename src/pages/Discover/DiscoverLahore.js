import React, {
  useMemo,
  useState,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Landmark,
  Shuffle,
  Layers,
  Navigation,
  ExternalLink,
  Sparkles,
  Info,
  Castle,
  Trees,
  Palette,
  Utensils,
  Tent,
} from "lucide-react";
import {
  lahorePlaces,
  luckySpinPlaces,
  placeCategories,
  LAHORE_BBOX,
  openStreetMapUrl,
  googleMapsSearchUrl,
} from "../../data/lahorePlaces";
import "./DiscoverLahore.css";

const TABS = [
  { id: "places", label: "Places", icon: Landmark },
  { id: "map", label: "Map", icon: MapPin },
  { id: "spin", label: "Lucky spin", icon: Shuffle },
];

const typeIcon = {
  historical: Castle,
  museum: Palette,
  park: Trees,
  entertainment: Tent,
  landmark: Landmark,
  food: Utensils,
};

function LahoreEmbedMap() {
  const { west, south, east, north } = LAHORE_BBOX;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${west}%2C${south}%2C${east}%2C${north}&layer=mapnik`;
  const fullMap = `https://www.openstreetmap.org/#map=11/31.52/74.34`;
  return (
    <div className="dl-map-shell">
      <iframe
        title="Lahore — OpenStreetMap"
        src={src}
        className="dl-map-frame"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        className="dl-map-full-link"
        href={fullMap}
        target="_blank"
        rel="noopener noreferrer"
      >
        <ExternalLink size={14} aria-hidden /> Open full map at OpenStreetMap
      </a>
    </div>
  );
}

function SpinWheel({ items, accentColors }) {
  const n = items.length;
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const spinSoundRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => {
    spinSoundRef.current = new Audio("/sound/spinwheel.mp3");
    spinSoundRef.current.volume = 0.24;
  }, []);

  useEffect(() => {
    if (result) {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      });
    }
  }, [result]);

  const conicBg = useMemo(() => {
    const slice = 360 / n;
    const parts = [];
    for (let i = 0; i < n; i += 1) {
      const c = accentColors[i % accentColors.length];
      const start = i * slice;
      const end = (i + 1) * slice;
      parts.push(`${c} ${start}deg ${end}deg`);
    }
    return `conic-gradient(from 0deg, ${parts.join(", ")})`;
  }, [n, accentColors]);

  const spin = useCallback(() => {
    if (spinning || n === 0) return;
    setSpinning(true);
    setResult(null);
    if (spinSoundRef.current) {
      spinSoundRef.current.currentTime = 0;
      spinSoundRef.current.play().catch(() => {});
    }
    const index = Math.floor(Math.random() * n);
    const slice = 360 / n;
    const jitter = slice * (0.2 + Math.random() * 0.6);
    const landingCenter = slice * index + jitter;
    const fullSpins = 5 + Math.floor(Math.random() * 3);
    const targetMod = (((360 - landingCenter) % 360) + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    let deltaToTarget = targetMod - currentMod;
    if (deltaToTarget < 0) deltaToTarget += 360;
    const totalRotate = rotation + fullSpins * 360 + deltaToTarget;
    setRotation(totalRotate);
    window.setTimeout(() => {
      setSpinning(false);
      setResult(items[index]);
    }, 4200);
  }, [spinning, n, rotation, items]);

  return (
    <div className="dl-spin">
      <div className="dl-spin-stage">
        <div className="dl-spin-pointer" aria-hidden />
        <button
          type="button"
          className={`dl-wheel ${spinning ? "dl-wheel--spinning" : ""}`}
          style={{
            transform: `rotate(${rotation}deg)`,
            backgroundImage: conicBg,
          }}
          onClick={spin}
          disabled={spinning}
          aria-label="Spin to pick a random Lahore outing"
        />
        <button
          type="button"
          className="dl-spin-hub"
          onClick={spin}
          disabled={spinning}
        >
          {spinning ? "…" : "Spin"}
        </button>
      </div>
      <p className="dl-spin-copy">
        Tap the wheel — we land on curated visiting & historical gems. Opens
        details below when done.
      </p>
      {result && (
        <div ref={resultRef} className="dl-spin-result reveal visible">
          <div className="dl-spin-result-head">
            <Sparkles size={18} aria-hidden /> Your pick for today
          </div>
          <h4>{result.name}</h4>
          <p className="muted">{result.summary}</p>
          <div className="dl-spin-result-meta">
            <span>
              <Navigation size={14} /> {result.area}
            </span>
            <span>{result.visitTime}</span>
          </div>
          <p className="dl-tip">
            <Info size={14} /> Tip: {result.tip}
          </p>
          <div className="dl-spin-actions">
            <a
              className="dl-btn-secondary"
              href={openStreetMapUrl(result.lat, result.lng)}
              target="_blank"
              rel="noopener noreferrer"
            >
              OSM pin
            </a>
            <a
              className="dl-btn-primary"
              href={googleMapsSearchUrl(result.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Directions
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DiscoverLahore() {
  const [tab, setTab] = useState("places");
  const [filter, setFilter] = useState("all");
  const [tabPulseKey, setTabPulseKey] = useState(0);
  const clickAudioRef = useRef(null);

  useEffect(() => {
    clickAudioRef.current = new Audio("/sound/click.mp3");
    clickAudioRef.current.volume = 0.22;
  }, []);

  const playClick = () => {
    if (!clickAudioRef.current) return;
    clickAudioRef.current.currentTime = 0;
    clickAudioRef.current.play().catch(() => {});
  };

  const handleSetTab = (id) => {
    setTab(id);
    setTabPulseKey((value) => value + 1);
    playClick();
  };

  const handleSelectFilter = (value) => {
    setFilter(value);
    playClick();
  };

  const filtered = useMemo(() => {
    if (filter === "all") return lahorePlaces;
    if (filter === "historical")
      return lahorePlaces.filter((p) => p.types.includes("historical"));
    if (filter === "visit") {
      return lahorePlaces.filter(
        (p) =>
          ["park", "entertainment", "food"].some((t) => p.types.includes(t)) ||
          ["minar", "greater-iqbal", "wagah-sunset", "walled-city"].includes(
            p.id,
          ),
      );
    }
    return lahorePlaces;
  }, [filter]);

  const wheelColors = useMemo(
    () => [
      "#EEF2FF",
      "#DCFCE7",
      "#FEF3C7",
      "#FCE7F3",
      "#E0F2FE",
      "#EDE9FE",
      "#FECACA",
    ],
    [],
  );

  return (
    <div className="discover-page">
      <header className="page-header discover-head">
        <h1>Discover Lahore</h1>
        <p>
          Visiting ideas, UNESCO heritage, a city map, and a playful spinner for
          your next outing.
        </p>
      </header>

      <nav
        className="discover-tabs"
        role="tablist"
        aria-label="Discover sections"
      >
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={`discover-tab ${tab === id ? "active" : ""}`}
            onClick={() => handleSetTab(id)}
          >
            <Icon
              key={`${id}-${tabPulseKey}`}
              className="tab-icon"
              size={18}
              aria-hidden
            />
            {label}
          </button>
        ))}
      </nav>

      {tab === "places" && (
        <section
          className="discover-section animate-in"
          aria-label="Places to visit"
        >
          <div className="discover-filters">
            <button
              type="button"
              className={filter === "all" ? "on" : ""}
              onClick={() => handleSelectFilter("all")}
            >
              All curated
            </button>
            <button
              type="button"
              className={filter === "historical" ? "on" : ""}
              onClick={() => handleSelectFilter("historical")}
            >
              Historical
            </button>
            <button
              type="button"
              className={filter === "visit" ? "on" : ""}
              onClick={() => handleSelectFilter("visit")}
            >
              Day out & outings
            </button>
          </div>
          <div className="places-grid">
            {filtered.map((p) => {
              const primaryType = p.types[0];
              const IconCmp = typeIcon[primaryType] || Layers;
              return (
                <article key={p.id} className="place-card card-hover">
                  <div className="place-thumb img-zoom">
                    <img src={p.image} alt="" loading="lazy" />
                    <span className="place-badge">
                      {placeCategories[primaryType] || primaryType}
                    </span>
                  </div>
                  <div className="place-body">
                    <div className="place-meta-top">
                      <IconCmp size={16} aria-hidden />
                      <span>{p.area}</span>
                    </div>
                    <h3>{p.name}</h3>
                    <p>{p.summary}</p>
                    <dl className="place-dl">
                      <div>
                        <dt>Ideal time</dt>
                        <dd>{p.visitTime}</dd>
                      </div>
                    </dl>
                    <div className="place-actions">
                      <a
                        href={googleMapsSearchUrl(p.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-muted"
                      >
                        <ExternalLink size={13} aria-hidden /> Google Maps
                      </a>
                      <a
                        href={openStreetMapUrl(p.lat, p.lng)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-muted"
                      >
                        <MapPin size={13} aria-hidden /> OpenStreetMap
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {tab === "map" && (
        <section
          className="discover-section animate-in"
          aria-label="Lahore map"
        >
          <div className="discover-map-header">
            <div>
              <h2 className="section-title">Lahore city map</h2>
              <p className="section-lead">
                Full interactive basemap (OpenStreetMap) covering the wider
                Lahore area. Use <strong>+ / −</strong> inside the frame to
                zoom; scroll to pan.
              </p>
            </div>
            <div
              className="map-tab-panel"
              role="tablist"
              aria-label="Map quick actions"
            >
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={`map-${id}`}
                  type="button"
                  className={`map-tab-button ${tab === id ? "active" : ""}`}
                  onClick={() => handleSetTab(id)}
                  aria-pressed={tab === id}
                >
                  <Icon size={14} aria-hidden />
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="map-layout">
            <div className="map-col">
              <LahoreEmbedMap />
            </div>
            <div className="map-pins">
              <h3 className="pins-title">Pinned spots</h3>
              <p className="pins-sub">Jump to a location in a new tab.</p>
              <ul className="pins-list">
                {lahorePlaces.map((p) => (
                  <li key={p.id}>
                    <a
                      href={openStreetMapUrl(p.lat, p.lng, 15)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="pins-name">{p.name}</span>
                      <span className="pins-area">{p.area}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="map-footnote">
                Tip: combine with <Link to="/explore">Explore</Link> for mixed
                listings. Map data © OpenStreetMap contributors.
              </p>
            </div>
          </div>
        </section>
      )}

      {tab === "spin" && (
        <section
          className="discover-section animate-in"
          aria-label="Lucky spin"
        >
          <div className="spin-layout">
            <div>
              <h2 className="section-title">Lucky spin — where next?</h2>
              <p className="section-lead">
                {luckySpinPlaces.length} hand-picked spots. One random pick each
                spin — great when you cannot decide.
              </p>
              <SpinWheel items={luckySpinPlaces} accentColors={wheelColors} />
            </div>
            <aside className="spin-aside">
              <h3>How it works</h3>
              <ol>
                <li>
                  Tap <strong>Spin</strong> on the wheel.
                </li>
                <li>Wait for the pointer to settle.</li>
                <li>Open maps and plan your route.</li>
              </ol>
              <p className="muted small">
                Purely client-side randomness — no telemetry. Respect local
                customs at shrines & mosques.
              </p>
            </aside>
          </div>
        </section>
      )}
    </div>
  );
}
