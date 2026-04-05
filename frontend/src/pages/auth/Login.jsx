import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const success = await login(email, password);
    setLoading(false);
    if (!success) {
      setError(t('LOGIN_FAILED'));
    } else {
      navigate('/');
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-green-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold text-green-700 text-center mb-8">{t('LOGIN')}</h2>
        
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-6" autoComplete="off">
          <input type="text" style={{display:'none'}} />
          <input type="password" style={{display:'none'}} />
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder={t('EMAIL')}
              className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
              value={email}
              autoComplete="off"
              readOnly
              onFocus={(e) => e.target.removeAttribute('readonly')}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
              type="password" 
              placeholder={t('PASSWORD')}
              className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
              value={password}
              autoComplete="new-password"
              readOnly
              onFocus={(e) => e.target.removeAttribute('readonly')}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl flex items-center justify-center disabled:opacity-70 transition-colors"
          >
            {loading ? '...' : t('LOGIN')}
          </button>
        </form>
        
        <p className="mt-6 text-center text-gray-600">
          <Link to="/register" className="text-green-600 font-semibold hover:underline">
            {t('DONT_HAVE_ACCOUNT')}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
