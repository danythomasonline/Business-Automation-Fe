import { create } from 'zustand';
import axiosGateway from '../config/serviceConfig';
import toastStore from './toastReducer';
import { getAuthData, setItem } from '../helpers/localStorage';

const { isLoggedIn } = getAuthData();
const loginStore = create((set) => ({
  isLoggedIn,
  loginData: null,
  loginLoading: false,
  loginError: null,
  loginAction: async (loginData) => {
    const { setSuccess, setError } = toastStore.getState();
    set({ loginLoading: true, error: null });

    try {
      const response = await axiosGateway.post('/auth/login', loginData);
      console.log('response', response);
      setSuccess('Login successful');
      if (response?.status === 200) {
        const authData = response.data?.data;
        setItem('accessToken', authData?.accessToken);
        setItem('authData', JSON.stringify(authData));
        set({
          loginData: response.data,
          loginLoading: false,
          isLoggedIn: true,
        });
      } else setError(response?.message || 'Invalid email or password');
    } catch (err) {
      setError(err?.response?.data?.message || 'Invalid email or password');
      set({ loginError: err.message, loginLoading: false });
    }
  },
  logOutAction: () => {
    localStorage?.removeItem('accessToken');
    localStorage?.removeItem('authData');
    set({ isLoggedIn: false, loginData: null });
  },
}));

export default loginStore;
