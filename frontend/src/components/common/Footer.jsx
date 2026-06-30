import React from 'react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-white font-bold text-lg mb-2">
              Easy<span className="text-indigo-400">Post</span>
            </h3>
            <p className="text-sm leading-relaxed">
              Your go-to platform for blogging and sharing ideas with the world.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <NavLink to="/" className="footer-link">Home</NavLink>
              </li>
              <li>
                <NavLink to="/about" className="footer-link">About</NavLink>
              </li>
              <li>
                <NavLink to="/login" className="footer-link">Login</NavLink>
              </li>
              <li>
                <NavLink to="/register" className="footer-link">Register</NavLink>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <p className="text-sm">Email: info@easypost.com</p>
            <p className="text-sm mt-1">Phone: +1 (123) 456-7890</p>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} EasyPost. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
