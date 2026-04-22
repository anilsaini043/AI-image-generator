import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000, // 30 seconds for image generation
});

export const generateImage = async ({ prompt }) => {
  const response = await api.post('/images/generate', { prompt });
  return response.data;
};

export const saveImage = async ({ title, prompt, imageUrl }) => {
  const response = await api.post('/images/save', { title, prompt, imageUrl });
  return response.data;
};

export const getImages = async (page = 1, limit = 10, filter = '') => {
  const response = await api.get(`/images?page=${page}&limit=${limit}&filter=${filter}`);
  return response.data;
};