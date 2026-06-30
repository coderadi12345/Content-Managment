import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const PublicNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive ? 'nav-link-public nav-link-public-active' : 'nav-link-public';

  return (
    <nav className="bg-slate-900 border-b border-slate-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="text-xl font-bold text-white tracking-tight">
            Easy<span className="text-indigo-400">Post</span>
          </Link>

          <button
            type="button"
            className="md:hidden text-slate-300 hover:text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <div className={`${isOpen ? 'flex' : 'hidden'} md:flex absolute md:relative top-16 md:top-0 left-0 md:left-auto w-full md:w-auto flex-col md:flex-row md:items-center gap-1 md:gap-6 bg-slate-900 md:bg-transparent border-t md:border-t-0 border-slate-800 md:border-0 px-4 py-3 md:p-0`}>
            <NavLink to="/" className={linkClass} onClick={() => setIsOpen(false)}>Home</NavLink>
            <NavLink to="/about" className={linkClass} onClick={() => setIsOpen(false)}>About</NavLink>
            <NavLink to="/login" className={linkClass} onClick={() => setIsOpen(false)}>Login</NavLink>
            <NavLink
              to="/register"
              className="mt-2 md:mt-0 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Register
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default PublicNav;
