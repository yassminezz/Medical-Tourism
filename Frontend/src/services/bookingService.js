import api from './api';

export const bookAppointment = async (bookingData) => {
  const response = await api.post('/bookings/appointments', bookingData);
  return response.data;
};

export const getUserAppointments = async () => {
  const response = await api.get('/bookings/appointments');
  return response.data;
};

export const updateAppointment = async (appointmentId, updateData) => {
  const response = await api.put(`/bookings/appointments/${appointmentId}`, updateData);
  return response.data;
};

export const deleteAppointment = async (appointmentId) => {
  const response = await api.delete(`/bookings/appointments/${appointmentId}`);
  return response.data;
};

export const bookHotel = async (bookingData) => {
  const response = await api.post('/bookings/hotels', bookingData);
  return response.data;
};

export const getUserHotelBookings = async () => {
  const response = await api.get('/bookings/hotels');
  return response.data;
};

export const updateHotelBooking = async (bookingId, updateData) => {
  const response = await api.put(`/bookings/hotels/${bookingId}`, updateData);
  return response.data;
};

export const deleteHotelBooking = async (bookingId) => {
  const response = await api.delete(`/bookings/hotels/${bookingId}`);
  return response.data;
};

export const bookTransport = async (bookingData) => {
  const response = await api.post('/bookings/transport', bookingData);
  return response.data;
};

export const getUserTransportBookings = async () => {
  const response = await api.get('/bookings/transport');
  return response.data;
};

export const updateTransportBooking = async (bookingId, updateData) => {
  const response = await api.put(`/bookings/transport/${bookingId}`, updateData);
  return response.data;
};

export const deleteTransportBooking = async (bookingId) => {
  const response = await api.delete(`/bookings/transport/${bookingId}`);
  return response.data;
};


