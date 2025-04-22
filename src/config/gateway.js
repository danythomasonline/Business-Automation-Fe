import axios from 'axios';
import { removeItem } from '../helpers/localStorage';
import useAlertReducer from '../store/toastReducer';

const Gateway = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

Gateway.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    const decryptedAccessToken = token;
    if (decryptedAccessToken)
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${decryptedAccessToken}`,
      };
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

Gateway.interceptors.response.use(
  (response) => response,
  ({ response }) => {
    const { error } = useAlertReducer.getState();
    if (response?.data?.statusCode === 401) {
      if (
        response?.data?.message !==
          'E-mail Id or phone number already exists' &&
        response?.message !== 'E-mail Id or phone number already exists'
      )
        error(response?.data?.message ?? response?.message);
      setTimeout(() => {
        window.location.href = '/';
      }, 3000);
      removeItem('accessToken');
      removeItem('authData');
    } else if (response?.data?.statusCode) {
      if (
        response?.data?.message !==
          'E-mail Id or phone number already exists' &&
        response?.message !== 'E-mail Id or phone number already exists'
      )
        error(response?.data?.message ?? response?.message);
    }
    return Promise.reject(response);
  }
);

export default Gateway;
