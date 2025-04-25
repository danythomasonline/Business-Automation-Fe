import { create } from 'zustand';
import toastStore from './toastReducer';
import {
  getBusinessDescription,
  postBusinessDescription,
} from '../service/business';

const businessStore = create((set, get) => ({
  businessDescriptionGet: {},
  isLoading: false,
  errorMessage: null,
  exitModal: false,

  postBusiness: async (payload) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ isLoading: true });
      const response = await postBusinessDescription(payload);
      set({ isLoading: false, exitModal: true });
      setSuccess(response?.data?.message || 'Business added successfully');
    } catch (error) {
      set({
        isLoading: false,
        errorMessage: error?.data?.message || error.message,
      });
      setError(error?.data?.message || 'Something went wrong!');
    }
  },

  getBusinessDescriptionGet: async (id) => {
    const { setError } = toastStore.getState();
    try {
      set({ isGetByIdLoading: true });
      const response = await getBusinessDescription(id);
      set({ businessDescriptionGet: response.data, isGetByIdLoading: false });
    } catch (error) {
      set({ isGetByIdLoading: false });
      setError(error?.data?.message || 'Something went wrong!');
    }
  },
}));

export default businessStore;
