import React, { useEffect, useState } from 'react';
import { getSession, setSession } from './api';

const Navbar = () => {
  const [username, setUsername] = useState(null);

  // Update username when csrid changes
  useEffect(() => {
    const csrid = getSession("csrid");
    if (csrid) {
      const storedUsername = getSession("username") || "User";
      setUsername(storedUsername);
    } else {
      setUsername(null);
    }
  }, []); // Empty dependency array to run once on mount

  const handleLogout = () => {
    window.sessionStorage.clear();
    setSession("csrid", null, 0); // Explicitly clear session
    setUsername(null); // Clear username state
    window.location.replace('/');
  };

  // Render navbar only if user is logged in
  if (!username) return null;

  return (
    <nav className="bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600 shadow-lg fixed w-full z-50" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <h1 className="text-white text-xl md:text-2xl font-bold">
            Grievance Portal
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-white text-sm hidden sm:block" aria-live="polite">
              Welcome, {username}
            </span>
            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white font-semibold py-2 px-6 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
              aria-label="Logout"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;