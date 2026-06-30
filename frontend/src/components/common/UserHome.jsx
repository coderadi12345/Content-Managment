import React from 'react';
import NavBar from './NavBar';
import { Outlet } from 'react-router-dom';

const UserHome = () => {
  return (
    <div className="page-shell">
      <NavBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </div>
    </div>
  );
};

export default UserHome;
