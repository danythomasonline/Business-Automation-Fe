import { create } from 'zustand';
import axiosGateway from '../config/serviceConfig';
import toastStore from './toastReducer';

const loginStore = create((set) => ({
  isLoggedIn: false,
  loginData: null,
  loginLoading: false,
  loginError: null,
  loginAction: async (loginData) => {
    const { setSuccess, setError } = toastStore.getState();
    set({ loginLoading: true, error: null });

    try {
      const response = await axiosGateway.post('/auth/login', loginData);
      setSuccess('Login successful');
      if (response?.status === 200)
        set({
          loginData: response.data,
          loginLoading: false,
          isLoggedIn: true,
        });
      else setError('Invalid email or password');
    } catch (err) {
      setError('Invalid email or password');
      set({ loginError: err.message, loginLoading: false });
    }
  },
}));

export default loginStore;
