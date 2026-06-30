import React from 'react';
import { Link } from 'react-router-dom';
import PublicNav from './PublicNav';
import Home2 from '../user/Home';

const Home = () => {
  return (
    <div className="page-shell">
      <PublicNav />

      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_white,_transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <p className="text-indigo-200 text-sm font-semibold uppercase tracking-widest mb-4">
            Share your story
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Craft, Connect, Communicate
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            Your words, your blog — publish ideas and discover stories from our community.
          </p>
          <Link to="/register" className="btn-primary bg-white text-indigo-700 hover:bg-indigo-50 text-base px-8 py-3">
            Start Writing Today
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">Latest Blogs</h2>
          <p className="text-slate-500 mt-2">Explore what others are sharing</p>
        </div>
        <Home2 />
      </section>
    </div>
  );
};

export default Home;
