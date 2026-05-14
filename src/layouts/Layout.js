import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import PageTransition from '../components/ui/PageTransition';
import FAQChatbot from '../components/faq/FAQChatbot';
import { LayoutShellProvider, useLayoutShell } from './LayoutContext';
import './Layout.css';

function LayoutInner({ children }) {
  const { sidebarCollapsed } = useLayoutShell();

  return (
    <div
      className={`app-layout ${sidebarCollapsed ? 'layout--sidebar-collapsed' : ''}`}
    >
      <Sidebar />
      <div className="main-area">
        <Topbar />
        <main className="main-content">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
      </div>
      <FAQChatbot />
    </div>
  );
}

export default function Layout({ children }) {
  return (
    <LayoutShellProvider>
      <LayoutInner>{children}</LayoutInner>
    </LayoutShellProvider>
  );
}
