import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useCallback,
} from "react";

const SoundContext = createContext({
  playPageTransition: () => {},
  playClick: () => {},
  playIntroSound: () => {},
});

export function SoundProvider({ children }) {
  const clickSoundRef = useRef(null);
  const pageSoundRef = useRef(null);
  const actionSoundRef = useRef(null);
  const introSoundRef = useRef(null);
  const introPlayedRef = useRef(false);

  useEffect(() => {
    clickSoundRef.current = new Audio("/sound/click.mp3");
    pageSoundRef.current = new Audio("/sound/swipe.mp3");
    actionSoundRef.current = new Audio("/sound/click.mp3");
    introSoundRef.current = new Audio("/sound/introsound.mp3");

    clickSoundRef.current.volume = 0.18;
    pageSoundRef.current.volume = 0.22;
    actionSoundRef.current.volume = 0.2;
    introSoundRef.current.volume = 0.3;
  }, []);

  const playSound = useCallback((audioRef) => {
    if (!audioRef.current) return;
    try {
      audioRef.current.currentTime = 0;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          // Silently handle autoplay policy rejections
          console.debug("Audio playback blocked by autoplay policy");
        });
        return playPromise;
      }
    } catch (error) {
      // ignore autoplay policy issues
      console.debug("Audio error:", error);
    }
    return undefined;
  }, []);

  const playClick = useCallback(() => {
    playSound(clickSoundRef);
  }, [playSound]);

  const playPageTransition = useCallback(() => {
    playSound(pageSoundRef);
  }, [playSound]);

  const playIntroSound = useCallback(() => {
    if (introPlayedRef.current) return;
    const playPromise = playSound(introSoundRef);
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          introPlayedRef.current = true;
        })
        .catch(() => {
          introPlayedRef.current = false;
        });
    } else {
      introPlayedRef.current = true;
    }
    return playPromise;
  }, [playSound]);

  useEffect(() => {
    const handleInteractive = (event) => {
      if (!(event.target instanceof Element)) return;
      const interactive = event.target.closest(
        'button, a, [role="button"], input[type="submit"], input[type="button"], .nav-item, .user-avatar, .faq-chip, .profile-tab, .stay-tab, .filter-pill, .view-btn, .book-now-btn',
      );
      if (interactive) {
        playClick();
      }
    };

    document.body.addEventListener("pointerdown", handleInteractive, {
      capture: true,
    });
    return () => {
      document.body.removeEventListener("pointerdown", handleInteractive, {
        capture: true,
      });
    };
  }, [playClick]);

  const value = useMemo(
    () => ({
      playClick,
      playPageTransition,
      playIntroSound,
    }),
    [playClick, playPageTransition, playIntroSound],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}
