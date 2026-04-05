import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Phone, MapPin } from 'lucide-react';

const Register = () => {
  const { register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', password: '', role: 'FARMER', location: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const success = await register(formData);
    setLoading(false);
    if (success) {
      navigate('/login');
    } else {
      setError(t('REGISTER_FAILED'));
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-green-50 px-4 py-10">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold text-green-700 text-center mb-8">{t('REGISTER')}</h2>
        
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
          <input type="text" style={{display:'none'}} />
          <input type="password" style={{display:'none'}} />
          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400" size={20} />
            <input name="name" type="text" placeholder={t('FULL_NAME')} onChange={handleChange} required autoComplete="name" className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-green-400 outline-none" />
          </div>
          
          <div className="relative">
            <Phone className="absolute left-3 top-3 text-gray-400" size={20} />
            <input name="phone" type="tel" placeholder={t('PHONE')} onChange={handleChange} required className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-green-400 outline-none" />
          </div>

          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
              name="email" 
              type="text" 
              placeholder={t('EMAIL')} 
              onChange={handleChange} 
              required 
              autoComplete="off" 
              readOnly
              onFocus={(e) => e.target.removeAttribute('readonly')}
              className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-green-400 outline-none" 
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
              name="password" 
              type="password" 
              placeholder={t('PASSWORD')} 
              onChange={handleChange} 
              required 
              autoComplete="new-password" 
              readOnly
              onFocus={(e) => e.target.removeAttribute('readonly')}
              className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-green-400 outline-none" 
            />
          </div>

          <div className="relative">
            <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
            <input name="location" type="text" placeholder={t('LOCATION')} onChange={handleChange} required className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-green-400 outline-none" />
          </div>

          <div className="pt-2">
            <p className="text-gray-600 mb-2 font-medium">{t('ROLE')}</p>
            <div className="flex gap-4">
              <label className="flex-1 flex gap-2 items-center p-3 border rounded-xl cursor-pointer hover:bg-green-50">
                <input type="radio" name="role" value="FARMER" checked={formData.role === 'FARMER'} onChange={handleChange} className="text-green-600 focus:ring-green-500" />
                {t('FARMER')}
              </label>
              <label className="flex-1 flex gap-2 items-center p-3 border rounded-xl cursor-pointer hover:bg-green-50">
                <input type="radio" name="role" value="LANDOWNER" checked={formData.role === 'LANDOWNER'} onChange={handleChange} className="text-green-600 focus:ring-green-500" />
                {t('LANDOWNER')}
              </label>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl disabled:opacity-70 transition">
            {loading ? '...' : t('REGISTER')}
          </button>
        </form>
        
        <p className="mt-6 text-center text-gray-600">
          <Link to="/login" className="text-green-600 font-semibold hover:underline">
            {t('ALREADY_HAVE_ACCOUNT')}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
