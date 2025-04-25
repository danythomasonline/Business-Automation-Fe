import { create } from 'zustand';
import toastStore from './toastReducer';
import {
  getBusinessDescription,
  postBusinessDescription,
} from '../service/business';

const businessStore = create((set, get) => ({
  businessDescriptionGet: {},
  isBusinessDescriptionLoading: false,
  errorMessage: null,
  postResponseData: {},

  postBusinessDescription: async (payload) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ isBusinessDescriptionLoading: true });
      const response = await postBusinessDescription(payload);
      set({
        isBusinessDescriptionLoading: false,
        postResponseData: response?.data,
      });
      setSuccess(response?.data?.message || 'Business added successfully');
    } catch (error) {
      set({
        isBusinessDescriptionLoading: false,
        errorMessage: error?.data?.message || error.message,
      });
      setError(error?.response?.data?.message || 'Something went wrong!');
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
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },
}));

export default businessStore;
