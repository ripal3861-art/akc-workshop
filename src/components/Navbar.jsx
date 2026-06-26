import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { motion } from 'framer-motion';

const Navbar = ({ title = 'AKC Workshop', showMenu = false }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showSidebar, setShowSidebar] = useState(false);

  const handleLogout = () => {
    logout();
  };

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Service', path: '/register-form' },
    { label: 'Riwayat Service', path: '/riwayat' },
    { label: 'Bantuan', path: '/bantuan' },
    { label: 'Kebijakan', path: '/kebijakan' },
    { label: 'Ketentuan', path: '/ketentuan' },
    { label: 'Layanan Service', path: '/layanan' },
  ];

  return (
    <>
      <nav className="navbar-bg px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {showMenu && (
            <button
              onClick={() => setShowSidebar(true)}
              className="text-white hover:bg-white/20 p-2 rounded-lg transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          )}
          <h1 className="text-xl font-bold">{title}</h1>
        </div>
        
        {user && (
          <button
            onClick={handleLogout}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-full text-sm font-semibold transition-all"
          >
            Logout
          </button>
        )}
      </nav>

      {/* Sidebar */}
      {showSidebar && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setShowSidebar(false)}
          />
          <motion.div
            className="fixed top-0 left-0 h-full w-80 bg-primary z-50 shadow-2xl"
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div className="text-white">
                    <p className="font-semibold">{user?.nama || 'User'}</p>
                    <p className="text-sm opacity-80">{user?.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSidebar(false)}
                  className="text-white hover:bg-white/20 p-2 rounded-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-2">
                {menuItems.map((item, index) => (
                  <Link
                    key={index}
                    to={item.path}
                    onClick={() => setShowSidebar(false)}
                    className="block text-white hover:bg-white/20 px-4 py-3 rounded-lg transition-all"
                  >
                    {item.label}
                  </Link>
                ))}
                
                <Link
                  to="/profile"
                  onClick={() => setShowSidebar(false)}
                  className="block text-white hover:bg-white/20 px-4 py-3 rounded-lg transition-all"
                >
                  Profile
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </>
  );
};

export default Navbar;
