import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';

const STORAGE_KEY = 'cityhub_sidebar_collapsed';

const LayoutShellContext = createContext(null);

export function LayoutShellProvider({ children }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, sidebarCollapsed ? '1' : '0');
    } catch (_) { /* noop */ }
  }, [sidebarCollapsed]);

  const toggleSidebar = useCallback(() => setSidebarCollapsed((v) => !v), []);

  const value = useMemo(
    () => ({ sidebarCollapsed, setSidebarCollapsed, toggleSidebar }),
    [sidebarCollapsed, toggleSidebar]
  );

  return (
    <LayoutShellContext.Provider value={value}>{children}</LayoutShellContext.Provider>
  );
}

export function useLayoutShell() {
  const ctx = useContext(LayoutShellContext);
  if (!ctx) {
    throw new Error('useLayoutShell must be used within LayoutShellProvider');
  }
  return ctx;
}
