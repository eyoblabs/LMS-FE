import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001', // Fallback for local development
  withCredentials: true, // Send cookies with requests if needed
});

export default axiosInstance;
