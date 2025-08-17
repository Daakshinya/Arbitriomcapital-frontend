import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

const Header = ({ user, setUser }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { to: '/home', label: 'Home' },
    {to: '/currency',label: 'Currency'},
        {to: '/documents',label: 'Documents'},
        {to: '/concierge',label:'Concierge'},
        {to: '/security',label:'Security'},
    { to: '/calendar', label: 'Calendar' },
    {to: '/recommendations',label:'Recommendations'},
    
    // You can add more links here
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to={user ? "/home" : "/login"} className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl flex items-center justify-center">
              <span className="text-white text-lg">🏛️</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">Arbitriom Capital</span>
          </Link>

          {user && (
            <nav className="hidden lg:flex items-center space-x-4">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} className={({ isActive }) => 
                  `px-3 py-2 text-sm font-medium rounded-md ${isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600'}`
                }>
                  {item.label}
                </NavLink>
              ))}
            </nav>
          )}

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                {user.role === 'bank' && (
                  <Link to="/upload-asset" className="hidden sm:inline-flex items-center px-4 py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 text-sm">
                    + List New Asset
                  </Link>
                )}
                <div className="hidden md:flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {user.username.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{user.username}</div>
                    <button onClick={handleLogout} className="text-xs text-red-500 hover:underline">Logout</button>
                  </div>
                </div>
              </>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Link to="/login" className="px-4 py-2 text-sm font-medium">Login</Link>
                <Link to="/register" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
