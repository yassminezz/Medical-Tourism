import api from './api';

export const getTransports = async () => {
  const response = await api.get('/transports');
  return response.data;
};

export const getAccessibleTransports = async () => {
  const response = await api.get('/transports/accessible');
  return response.data;
};


