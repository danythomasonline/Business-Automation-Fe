import { create } from 'zustand';
import axiosGateway from '../config/serviceConfig';

const loginStore = create((set) => ({
  isLoggedIn: false,
  loginData: null,
  loginLoading: false,
  loginError: null,
  loginAction: async (loginData) => {
    set({ loginLoading: true, error: null });

    try {
      const response = await axiosGateway.post('/auth/login', loginData);
      set({ loginData: response.data, loginLoading: false });
    } catch (err) {
      set({ loginError: err.message, loginLoading: false });
    }
  },
}));

export default loginStore;
