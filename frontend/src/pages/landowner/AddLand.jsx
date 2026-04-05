import React, { useState } from 'react';
import api from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { MapPin, IndianRupee, Sprout, Fullscreen, ImagePlus } from 'lucide-react';

const AddLand = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    size: '', location: '',  previous_crop: '', season: '', price: '', fertility_score: ''
  });
  const [image, setImage] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let imageUrl = null;
      if (image) {
        const fileData = new FormData();
        fileData.append('file', image);
        const { data: uploadRes } = await api.post('/lands/upload', fileData, { headers: { 'Content-Type': 'multipart/form-data' }});
        imageUrl = uploadRes.data.filename;
      }
      
      const payload = {
        size: parseFloat(formData.size),
        location: formData.location,
        previous_crop: formData.previous_crop,
        season: formData.season,
        price: parseFloat(formData.price),
        fertility_score: formData.fertility_score ? parseFloat(formData.fertility_score) : null,
        images: imageUrl
      };
      
      await api.post('/lands/', payload);
      alert(t('LAND_ADD_SUCCESS'));
      navigate('/landowner/lands');
    } catch (e) {
      alert(t('LAND_ADD_FAIL'));
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-green-800 mb-8">{t('ADD_LAND')}</h2>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative">
            <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
            <input name="location" type="text" placeholder={t('LOCATION')} required onChange={handleChange} className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-green-400 outline-none bg-gray-50" />
          </div>
          
          <div className="relative">
            <Fullscreen className="absolute left-3 top-3 text-gray-400" size={20} />
            <input name="size" type="number" step="0.01" placeholder={t('SIZE')} required onChange={handleChange} className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-green-400 outline-none bg-gray-50" />
          </div>

          <div className="relative">
            <IndianRupee className="absolute left-3 top-3 text-gray-400" size={20} />
            <input name="price" type="number" step="0.01" placeholder={t('PRICE')} required onChange={handleChange} className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-green-400 outline-none bg-gray-50" />
          </div>

          <div className="relative">
            <Sprout className="absolute left-3 top-3 text-gray-400" size={20} />
            <input name="fertility_score" type="number" step="0.01" placeholder={t('FERTILITY')} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-green-400 outline-none bg-gray-50" />
          </div>

          <div className="relative">
            <input name="previous_crop" type="text" placeholder={t('PREVIOUS_CROP')} onChange={handleChange} className="w-full px-4 py-3 border rounded-xl focus:ring-green-400 outline-none bg-gray-50" />
          </div>

          <div className="relative">
            <input name="season" type="text" placeholder={t('SEASON')} onChange={handleChange} className="w-full px-4 py-3 border rounded-xl focus:ring-green-400 outline-none bg-gray-50" />
          </div>
        </div>

        <div className="border border-dashed border-gray-300 rounded-xl p-6 text-center bg-gray-50 hover:bg-gray-100 transition">
          <label className="cursor-pointer flex flex-col items-center">
            <ImagePlus size={32} className="text-green-600 mb-2" />
            <span className="text-gray-600 font-medium">{image ? image.name : t('UPLOAD_IMAGE')}</span>
            <input type="file" className="hidden" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
          </label>
        </div>

        <button type="submit" disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl disabled:opacity-70 transition text-lg mt-4 shadow-md">
          {loading ? t('LOADING') : t('SUBMIT')}
        </button>
      </form>
    </div>
  );
};

export default AddLand;
