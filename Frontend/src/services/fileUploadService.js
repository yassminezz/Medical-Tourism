import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const fileUploadService = {
  uploadProfileImage: async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post(`${API_URL}/FileUpload/profile`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data.imageUrl;
    } catch (error) {
      console.error('Error uploading profile image:', error);
      throw error;
    }
  },

  uploadDoctorImage: async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post(`${API_URL}/FileUpload/doctor`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data.imageUrl;
    } catch (error) {
      console.error('Error uploading doctor image:', error);
      throw error;
    }
  },

  getImageUrl: (imagePath) => {
    if (!imagePath) return 'https://avatar.iran.liara.run/public/10';
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:5000${imagePath}`;
  },
};

export default fileUploadService;

