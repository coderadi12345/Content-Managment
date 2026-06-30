import React from 'react';
import { Link } from 'react-router-dom';
import PublicNav from './PublicNav';
import p1 from '../../Images/p1.jpg';

const About = () => {
  return (
    <div className="page-shell">
      <PublicNav />

      <section className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold mb-3">About EasyPost</h1>
          <p className="text-indigo-100 max-w-2xl mx-auto">
            A simple, beautiful space to write, publish, and connect with readers around the world.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="about-content">
          <div className="left-content">
            <h3>Write without limits</h3>
            <p>
              EasyPost gives you the tools to share your thoughts, stories, and expertise.
              Create rich blog posts with images, engage with likes and comments, and build
              your audience — all in one place.
            </p>
            <Link to="/register" className="btn-primary mt-4 inline-flex">
              Get Started
            </Link>
          </div>
          <div className="right-content">
            <img src={p1} alt="Blogging illustration" />
          </div>
        </div>

        <div className="about-content">
          <div className="right-content order-2 md:order-1">
            <img src={p1} alt="Community illustration" />
          </div>
          <div className="left-content order-1 md:order-2">
            <h3>Built for community</h3>
            <p>
              Discover posts from writers across the platform, leave thoughtful comments,
              and show appreciation with likes. Whether you are a casual blogger or a
              dedicated creator, EasyPost is your home on the web.
            </p>
            <Link to="/login" className="btn-outline mt-4 inline-flex">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
