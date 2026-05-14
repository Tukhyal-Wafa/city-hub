import React, { useEffect, useState } from "react";
import { useSound } from "../../contexts/SoundContext";
import "./SplashScreen.css";

export default function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState("enter"); // enter → pulse → text → exit
  const { playIntroSound } = useSound();
  const [introTriggered, setIntroTriggered] = useState(false);

  useEffect(() => {
    let mounted = true;

    const attemptAutoIntro = () => {
      const playResult = playIntroSound();
      if (playResult && typeof playResult.then === "function") {
        playResult
          .then(() => {
            if (mounted) setIntroTriggered(true);
          })
          .catch(() => {
            // keep hint visible if autoplay is blocked
          });
      } else {
        setIntroTriggered(true);
      }
    };

    attemptAutoIntro();

    const handleFirstInteraction = () => {
      if (!introTriggered) {
        setIntroTriggered(true);
        playIntroSound();
        document.removeEventListener("click", handleFirstInteraction);
        document.removeEventListener("touchstart", handleFirstInteraction);
        document.removeEventListener("keydown", handleFirstInteraction);
      }
    };

    if (!introTriggered) {
      document.addEventListener("click", handleFirstInteraction);
      document.addEventListener("touchstart", handleFirstInteraction);
      document.addEventListener("keydown", handleFirstInteraction);
    }

    const t1 = setTimeout(() => setPhase("pulse"), 600);
    const t2 = setTimeout(() => setPhase("text"), 1400);
    const t3 = setTimeout(() => setPhase("exit"), 2600);
    const t4 = setTimeout(() => onDone(), 3200);
    return () => {
      mounted = false;
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      document.removeEventListener("click", handleFirstInteraction);
      document.removeEventListener("touchstart", handleFirstInteraction);
      document.removeEventListener("keydown", handleFirstInteraction);
    };
  }, [onDone, playIntroSound, introTriggered]);

  return (
    <div className={`splash-screen ${phase === "exit" ? "splash-exit" : ""}`}>
      {/* Animated background blobs */}
      <div className="splash-blob blob-1" />
      <div className="splash-blob blob-2" />
      <div className="splash-blob blob-3" />

      {/* Grid overlay */}
      <div className="splash-grid" />

      <div className="splash-content">
        {/* Logo animation */}
        <div
          className={`splash-logo-wrap ${phase !== "enter" ? "logo-visible" : ""}`}
        >
          <div
            className={`splash-logo-ring ring-outer ${phase === "pulse" || phase === "text" ? "ring-spin" : ""}`}
          />
          <div
            className={`splash-logo-ring ring-inner ${phase === "pulse" || phase === "text" ? "ring-spin-reverse" : ""}`}
          />
          <div className="splash-logo-icon">
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
              <rect
                x="6"
                y="18"
                width="14"
                height="28"
                rx="2"
                fill="white"
                opacity="0.9"
              />
              <rect x="22" y="8" width="20" height="38" rx="2" fill="white" />
              <rect x="9" y="22" width="4" height="4" rx="1" fill="#040220" />
              <rect x="9" y="30" width="4" height="4" rx="1" fill="#040220" />
              <rect x="25" y="12" width="5" height="5" rx="1" fill="#040220" />
              <rect x="33" y="12" width="5" height="5" rx="1" fill="#040220" />
              <rect x="25" y="21" width="5" height="5" rx="1" fill="#040220" />
              <rect x="33" y="21" width="5" height="5" rx="1" fill="#040220" />
              <rect x="28" y="34" width="8" height="12" rx="1" fill="#040220" />
              <circle cx="42" cy="12" r="7" fill="#100F34" />
              <circle cx="42" cy="12" r="3" fill="white" />
              <path
                d="M42 19 L42 24"
                stroke="#100F34"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Text */}
        <div
          className={`splash-text-wrap ${phase === "text" ? "text-visible" : ""}`}
        >
          <div className="splash-title">
            {"CityHub".split("").map((char, i) => (
              <span
                key={i}
                className="splash-char"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {char}
              </span>
            ))}
          </div>
          <div className="splash-subtitle">
            <span className="splash-city">Lahore</span>
            <span className="splash-dot-sep">·</span>
            <span>Your City, All in One Place</span>
          </div>
          <div className="splash-tagline">
            <span className="tag">🏨 Hotels</span>
            <span className="tag">🔧 Services</span>
            <span className="tag">🍔 Food</span>
            <span className="tag">💼 Jobs</span>
          </div>
        </div>

        {/* Loading bar */}
        <div
          className={`splash-loader ${phase === "text" ? "loader-active" : ""}`}
        >
          <div className="loader-track">
            <div className="loader-fill" />
          </div>
          <div className="loader-text">Loading Lahore...</div>
        </div>

        {/* Interaction hint */}
        {!introTriggered && (
          <div className="splash-interaction-hint">
            <span className="hint-icon">👆</span>
            <span className="hint-text">Click or tap to start</span>
          </div>
        )}
      </div>

      {/* Bottom wave */}
      <div className="splash-wave">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="rgba(255,255,255,0.08)"
          />
        </svg>
      </div>
    </div>
  );
}
