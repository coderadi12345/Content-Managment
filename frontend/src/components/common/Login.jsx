import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import PublicNav from './PublicNav';

const Login = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: '',
    email: '',
    password: '',
    type: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!data?.email || !data?.password) {
      return alert('Please fill all fields');
    }

    axios
      .post('http://localhost:8000/api/user/login', data)
      .then((res) => {
        if (res.data.success) {
          alert(res.data.message);
          localStorage.setItem('token', res.data.token);
          localStorage.setItem('user', JSON.stringify(res.data.userData));
          const redirectPath = res.data.userData.type === 'admin' ? '/admin/users' : '/user/home';
          navigate(redirectPath);
          setTimeout(() => window.location.reload(), 100);
        } else {
          alert(res.data.message);
        }
      })
      .catch((err) => {
        if (err.response && err.response.status === 401) {
          alert("User doesn't exist");
        }
        navigate('/login');
      });
  };

  return (
    <div className="page-shell">
      <PublicNav />

      <div className="flex items-center justify-center px-4 py-16">
        <div className="card-surface w-full max-w-md p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
            <p className="text-slate-500 mt-1 text-sm">Sign in to your EasyPost account</p>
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
                autoComplete="email"
                required
                className="input-field"
                placeholder="you@example.com"
                value={data.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="input-field"
                placeholder="••••••••"
                value={data.password}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn-primary w-full py-3">
              Sign In
            </button>

            <div className="text-sm text-center space-y-2 text-slate-600">
              <p>
                Forgot password?{' '}
                <Link to="/forgotpassword" className="text-indigo-600 hover:text-indigo-500 font-medium">
                  Reset here
                </Link>
              </p>
              <p>
                Don&apos;t have an account?{' '}
                <Link to="/register" className="text-indigo-600 hover:text-indigo-500 font-medium">
                  Sign up
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
