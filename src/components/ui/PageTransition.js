import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSound } from "../../contexts/SoundContext";
import "./PageTransition.css";

export default function PageTransition({ children }) {
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const { playPageTransition } = useSound();

  useEffect(() => {
    setVisible(false);
    const t = setTimeout(() => {
      setVisible(true);
      if (playPageTransition) playPageTransition();
    }, 30);
    return () => clearTimeout(t);
  }, [location.pathname, playPageTransition]);

  return (
    <div className={`page-transition ${visible ? "page-visible" : ""}`}>
      {children}
    </div>
  );
}
