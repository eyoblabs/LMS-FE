import axios from 'axios';
import { ENV } from './env';

const serverAxiosInstance = axios.create({
  baseURL: `${ENV.backendUrl}/api/v1`,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }
});

export default serverAxiosInstance;
