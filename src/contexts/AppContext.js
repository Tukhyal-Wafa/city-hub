import React, { createContext, useContext, useState } from "react";
import { initialBookings } from "../data/lahoreData";

const defaultSharedPhotos = [
  {
    id: "sample1",
    title: "Badshahi Mosque Sunrise",
    caption: "Golden hour at the historic mosque in Old Lahore.",
    image:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=1200&q=80",
    author: "CityHub",
    createdAt: "2026-05-13 08:30",
  },
  {
    id: "sample2",
    title: "Walled City Street",
    caption: "Colors and street life of the Walled City.",
    image:
      "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=1200&q=80",
    author: "CityHub",
    createdAt: "2026-05-13 09:10",
  },
];

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [bookings, setBookings] = useState(initialBookings);
  const [savedItems, setSavedItems] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [sharedPhotos, setSharedPhotos] = useState(() => {
    if (typeof window === "undefined") return defaultSharedPhotos;
    try {
      const stored = JSON.parse(
        window.localStorage.getItem("cityhub_shared_photos") || "null",
      );
      return Array.isArray(stored) && stored.length > 0
        ? stored
        : defaultSharedPhotos;
    } catch {
      return defaultSharedPhotos;
    }
  });

  const addBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: `BK${String(bookings.length + 1).padStart(3, "0")}`,
      bookingId: `BK-${String(bookings.length + 1).padStart(3, "0")}-2024`,
      statusHistory: ["Pending"],
      status: "Pending",
      paymentStatus: "Pending",
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const cancelBooking = (id) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status: "Cancelled",
              statusHistory: [...b.statusHistory, "Cancelled"],
            }
          : b,
      ),
    );
  };

  const toggleSaved = (item) => {
    setSavedItems((prev) => {
      const exists = prev.find((s) => s.id === item.id && s.type === item.type);
      if (exists)
        return prev.filter((s) => !(s.id === item.id && s.type === item.type));
      return [...prev, item];
    });
  };

  const isSaved = (id, type) =>
    savedItems.some((s) => s.id === id && s.type === type);

  const addRecentlyViewed = (item) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter(
        (r) => !(r.id === item.id && r.type === item.type),
      );
      return [item, ...filtered].slice(0, 10);
    });
  };

  const saveSharedPhotos = (photos) => {
    setSharedPhotos(photos);
    try {
      window.localStorage.setItem(
        "cityhub_shared_photos",
        JSON.stringify(photos),
      );
    } catch {
      // Ignore local storage errors in private mode
    }
  };

  const addSharedPhoto = (photo) => {
    saveSharedPhotos([photo, ...sharedPhotos]);
  };

  const updateSharedPhoto = (id, updates) => {
    saveSharedPhotos(
      sharedPhotos.map((photo) =>
        photo.id === id ? { ...photo, ...updates } : photo,
      ),
    );
  };

  const removeSharedPhoto = (id) => {
    saveSharedPhotos(sharedPhotos.filter((photo) => photo.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        bookings,
        addBooking,
        cancelBooking,
        savedItems,
        toggleSaved,
        isSaved,
        recentlyViewed,
        addRecentlyViewed,
        sharedPhotos,
        addSharedPhoto,
        updateSharedPhoto,
        removeSharedPhoto,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
