import api from './api';

export const applicationService = {
  applyForLand: async (applicationData) => {
    const res = await api.post('/applications', applicationData);
    return res.data;
  },
  
  getMyApplications: async () => {
    const res = await api.get('/applications/mine');
    return res.data;
  },
  
  updateApplicationStatus: async (appId, status) => {
    const res = await api.put(`/applications/${appId}/status`, { status });
    return res.data;
  }
};
