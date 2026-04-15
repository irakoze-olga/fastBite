import React, { useState } from 'react';
import api from '../api';
import { useNavigate, Link } from 'react-router-dom';
import { User } from 'lucide-react';
import crispies from '../assets/crispies.jpeg';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'CLIENT',
    name: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', formData);
      navigate('/login');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex font-sans">
      <div className="w-1/2 bg-[#1a1a1a] flex flex-col items-center justify-center p-12 text-white">
        <img src="/logo.svg" alt="FastBite" className="w-16 h-16 mb-8" />
        <h1 className="text-5xl font-cursive font-bold mb-4">Create your FastBite account</h1>
        <img
          src= {crispies}
          alt= "French Fries"
          className= "w-80 h-80 object-cover rounded-full mt-8"
        />
      </div>

      <div className="w-1/2 bg-[#f5f0e8] flex items-center justify-center p-12">
        <div className="w-full max-w-md">
          <h2 className="text-4xl font-bold text-gray-800 mb-8 flex items-center gap-3">
            Sign up <User size={32} className="text-[#fd6e05]" />
          </h2>

          {error && <div className="bg-red-50 text-red-500 p-4 rounded-xl text-sm font-medium border border-red-100 mb-6">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#fd6e05] transition-all"
                placeholder="Username"
                required
              />
            </div>

            <div>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#fd6e05] transition-all"
                placeholder="example@gmail.com"
                required
              />
            </div>

            <div>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:border-[#fd6e05] transition-all"
                placeholder="Password"
                required
              />
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-gray-300"></div>
              <span className="text-gray-500 font-medium">or</span>
              <div className="flex-1 h-px bg-gray-300"></div>
            </div>

            <button
              type="button"
              className="w-full bg-white border-2 border-gray-200 text-gray-700 font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </button>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-gray-700 ml-1">I am a...</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'CLIENT' })}
                  className={`py-3 rounded-xl font-bold transition-all ${formData.role === 'CLIENT' ? 'bg-[#fd6e05] text-white' : 'bg-white border-2 border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                >
                  Client
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'RESTAURANT' })}
                  className={`py-3 rounded-xl font-bold transition-all ${formData.role === 'RESTAURANT' ? 'bg-[#fd6e05] text-white' : 'bg-white border-2 border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                >
                  Restaurant
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#fd6e05] text-white font-bold py-4 rounded-xl hover:bg-[#e65c00] transition-all"
            >
              Sign up
            </button>
          </form>

          <p className="text-center text-gray-600 mt-6">
            Already have an account? <Link to="/login" className="text-[#fd6e05] font-bold hover:underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
