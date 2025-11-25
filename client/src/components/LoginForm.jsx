// client/src/components/LoginForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [message, setMessage] = useState('');
  const { login, user, loading, error } = useAuth();
  const navigate = useNavigate();

  // Redirect jika sudah login
  useEffect(() => {
    if (user) {
      navigate(user.role === 'admin' ? '/' : '/flights');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (isRegistering) {
      try {
        const res = await fetch('http://localhost:5000/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || 'Registrasi gagal');
        }

        setMessage('✅ Registrasi berhasil! Silakan login.');
        setIsRegistering(false);
        setUsername('');
        setPassword('');
      } catch (err) {
        setMessage(`❌ ${err.message}`);
      }
    } else {
      const success = await login(username, password);
      if (success) {
        setMessage('✅ Login berhasil! Mengalihkan...');
      } else {
        setMessage(`❌ ${error || 'Login gagal'}`);
      }
    }
  };

  if (user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="text-green-600 text-lg">Anda sudah login!</div>
          <div className="mt-4">Mengalihkan...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          {isRegistering ? 'Buat Akun' : 'Login'}
        </h2>

        {message && (
          <div className={`mb-4 p-3 rounded text-center ${
            message.includes('❌') 
              ? 'bg-red-100 text-red-700 border border-red-200' 
              : 'bg-green-100 text-green-700 border border-green-200'
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Username
            </label>
            <input
              type="text"
              placeholder="Masukkan username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              disabled={loading}
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '🔄 Memproses...' : (isRegistering ? 'Daftar' : 'Login')}
          </button>
        </form>

        <div className="mt-5 text-center text-sm text-gray-600">
          {isRegistering ? 'Sudah punya akun? ' : 'Belum punya akun? '}
          <button
            type="button"
            onClick={() => {
              setIsRegistering(!isRegistering);
              setMessage('');
              setUsername('');
              setPassword('');
            }}
            className="text-blue-600 hover:underline font-medium ml-1"
            disabled={loading}
          >
            {isRegistering ? 'Login di sini' : 'Daftar di sini'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
