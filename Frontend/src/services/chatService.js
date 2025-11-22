import api from './api';
import doctorApi from './doctorApi';

const getApiInstance = () => {
  const doctorToken = localStorage.getItem('doctorToken');
  return doctorToken ? doctorApi : api;
};

export const sendMessage = async (messageData) => {
  const apiInstance = getApiInstance();
  await apiInstance.post('/chat/send', messageData);
};

export const getConversation = async (otherUserId, lastMessageId = 0) => {
  const apiInstance = getApiInstance();
  const response = await apiInstance.get(`/chat/conversation/${otherUserId}`, {
    params: { lastMessageId }
  });
  return response.data;
};

export const getAllConversations = async () => {
  const apiInstance = getApiInstance();
  const response = await apiInstance.get('/chat/conversations');
  return response.data;
};

export const markAsRead = async (messageId) => {
  const apiInstance = getApiInstance();
  await apiInstance.put(`/chat/${messageId}/read`);
};


