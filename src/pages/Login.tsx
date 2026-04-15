import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import omletImg from '@assets/omlet.jpeg';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data);
      if (res.data.role === 'RESTAURANT') {
        navigate('/restaurant-dashboard');
      } else {
        navigate('/client-dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex font-sans">
      <div className="w-1/2 bg-[#1a1a1a] flex flex-col items-center justify-center p-12 text-white">
        <img src="/logo.svg" alt="FastBite" className="w-16 h-16 mb-8" />
        <h1 className="text-5xl font-cursive font-bold mb-4">Login to FastBite</h1>
        <img
          src={omletImg}
          alt="Omelet"
          className="w-80 h-80 object-cover rounded-full mt-8"
        />
      </div>

      <div className="w-1/2 bg-[#f5f0e8] flex items-center justify-center p-12">
        <div className="w-full max-w-md">
          <h2 className="text-4xl font-bold text-gray-800 mb-8">Login</h2>

          {error && <div className="bg-red-50 text-red-500 p-4 rounded-xl text-sm font-medium border border-red-100 mb-6">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#fd6e05] transition-all"
                placeholder="Username"
              />
            </div>

            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#fd6e05] transition-all"
                placeholder="example@gmail.com"
                required
              />
            </div>

            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#fd6e05] transition-all"
                placeholder="Password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#fd6e05] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#e65c00] transition-all"
            >
              Login <ArrowRight size={20} />
            </button>
          </form>

          <div className="mt-6 text-left text-gray-600 space-y-3">
            <p>
              Don't have an account?{' '}
              <Link to="/register" className="text-[#fd6e05] font-bold hover:underline">Sign up</Link>
            </p>
            <Link to="/landingPage" className="inline-flex items-center gap-2 text-[#fd6e05] font-bold hover:underline">
              <ArrowLeft size={20} /> Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
