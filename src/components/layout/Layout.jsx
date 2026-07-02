import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Footer from './Footer';
import AlertPopup from '../alerts/AlertPopup';
import DangerAlarm from '../alerts/DangerAlarm';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="page-wrapper grid-bg">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Navbar
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main className="main-content">
        <div className="content-area">
          <Outlet context={{ searchQuery }} />
        </div>
        <Footer />
      </main>
      <AlertPopup />
      <DangerAlarm />
      <style>{`
        .main-content {
          margin-left: var(--sx-sidebar-width);
          padding-top: var(--sx-navbar-height);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .content-area {
          flex: 1;
          padding: 1.5rem;
        }
      `}</style>
    </div>
  );
};

export default Layout;
