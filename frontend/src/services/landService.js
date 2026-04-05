import api from './api';

export const landService = {
  getAllLands: async () => {
    const res = await api.get('/lands');
    return res.data;
  },
  
  getMyLands: async () => {
    const res = await api.get('/lands/mine');
    return res.data;
  },
  
  createLand: async (landData) => {
    const res = await api.post('/lands', landData);
    return res.data;
  },
  
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await api.post('/lands/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
  },
  
  getSavedLands: async () => {
    const res = await api.get('/lands/saved');
    return res.data;
  },
  
  saveLand: async (landId) => {
    const res = await api.post(`/lands/${landId}/save`);
    return res.data;
  },
  
  removeSavedLand: async (savedId) => {
    const res = await api.delete(`/lands/saved/${savedId}`);
    return res.data;
  },
  
  getRecommendation: async (fertilityScore, previousCrop) => {
    const res = await api.post('/ml/recommend', {
      fertility_score: fertilityScore || 50,
      previous_crop: previousCrop || 'Unknown'
    });
    return res.data;
  }
};
