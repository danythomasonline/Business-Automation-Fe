import axios from 'axios';
import loginStore from '../store/loginReducer';

const Gateway = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api/v1`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

const PythonGateway = axios.create({
  baseURL: `${import.meta.env.VITE_PYTHON_API_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 100000,
});

[Gateway, PythonGateway].forEach((instance) => {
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
});

Gateway.interceptors.response.use(
  (response) => response,
  ({ response }) => {
    if (response?.data?.statusCode === 401) {
      if (
        response?.data?.message !==
          'E-mail Id or phone number already exists' &&
        response?.message !== 'E-mail Id or phone number already exists'
      )
        logOutAction();
    }
    return Promise.reject(response);
  }
);

export { Gateway, PythonGateway };
