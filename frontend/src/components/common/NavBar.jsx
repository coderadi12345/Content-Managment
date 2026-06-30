import React, { useContext, useState } from 'react';
import { UserContext } from '../../App.jsx';
import { NavLink } from 'react-router-dom';

const NavBar = () => {
  const user = useContext(UserContext);
  const type = user?.userData?.type || 'user';
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (!user) {
    return null;
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  const navLinkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-slate-300 hover:text-white hover:bg-slate-800'
    }`;

  const links = type === 'user' ? (
    <>
      <NavLink to="/user/home" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Home</NavLink>
      <NavLink to="/user/post" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Post a Blog</NavLink>
      <NavLink to="/user/blogs" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>My Blogs</NavLink>
    </>
  ) : (
    <>
      <NavLink to="/admin/users" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>All Users</NavLink>
      <NavLink to="/admin/blogs" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>All Blogs</NavLink>
    </>
  );

  return (
    <nav className="bg-slate-900 border-b border-slate-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="text-xl font-bold text-white tracking-tight">
            Easy<span className="text-indigo-400">Post</span>
          </div>

          <div className="hidden md:flex items-center gap-2">
            {links}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <span className="text-slate-300 text-sm">Hi, {user.userData.name}</span>
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-lg text-sm font-medium text-red-400 border border-red-400/50 hover:bg-red-500/10 hover:text-red-300 transition-colors"
            >
              Log Out
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-slate-300 hover:text-white p-2"
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-800 py-3 space-y-1">
            {links}
            <div className="pt-3 mt-2 border-t border-slate-800 flex items-center justify-between px-3">
              <span className="text-slate-300 text-sm">Hi, {user.userData.name}</span>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-red-400 border border-red-400/50"
              >
                Log Out
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
