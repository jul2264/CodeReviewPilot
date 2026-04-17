import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const analyzeCode = async (code, language) => {
  try {
    const response = await api.post('/code/analyze', { code, language });
    return response.data;
  } catch (error) {
    console.error('API Error (analyzeCode):', error.response?.data || error.message);
    throw error;
  }
};

export const getFeedback = async (submissionId) => {
  try {
    const response = await api.get(`/feedback/${submissionId}`);
    return response.data;
  } catch (error) {
    console.error('API Error (getFeedback):', error.response?.data || error.message);
    throw error;
  }
};

export default api;
