import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import PublicNav from './PublicNav';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!data.email || !data.password || !data.confirmPassword) {
      alert('Please fill all fields');
      return;
    }

    if (data.password !== data.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    await axios
      .post('http://localhost:8001/api/user/forgotpassword', data)
      .then((res) => {
        if (res.data.success) {
          alert('Your password has been changed!');
          navigate('/login');
        } else {
          alert(res.data.message);
        }
      })
      .catch((err) => {
        if (err.response && err.response.status === 401) {
          alert("User doesn't exist");
        }
        navigate('/register');
      });
  };

  return (
    <div className="page-shell">
      <PublicNav />

      <div className="flex items-center justify-center px-4 py-16">
        <div className="card-surface w-full max-w-md p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Reset password</h2>
            <p className="text-slate-500 mt-1 text-sm">Enter your email and new password</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="input-field"
                value={data.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                New Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="input-field"
                value={data.password}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-1.5">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                className="input-field"
                value={data.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn-primary w-full py-3">
              Change Password
            </button>

            <p className="text-sm text-center text-slate-600">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="text-indigo-600 hover:text-indigo-500 font-medium">
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
