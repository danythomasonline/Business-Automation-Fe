import { create } from 'zustand';
import toastStore from './toastReducer';
import {
  deleteBusiness,
  getBusinessDescription,
  getBusinessList,
  getByIdBusiness,
  patchBusiness,
  postBusiness,
  postBusinessDescription,
} from '../service/business';

const businessStore = create((set, get) => ({
  businessDescriptionGet: {},
  isBusinessDescriptionLoading: false,
  errorMessage: null,
  postResponseData: {},
  isBusinessLoading: false,
  businessData: {},
  existModal: false,
  isGetByIdLoading: false,
  businessDetail: {},
  isLoading: false,
  businessList: [],
  isDeleteLoading: false,

  getBusinessList: async (params) => {
    const { setError } = toastStore.getState();
    try {
      set({ isLoading: true });
      const response = await getBusinessList({ params });
      set({ businessList: response.data?.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },

  postBusinessDescription: async (payload) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ isBusinessDescriptionLoading: true });
      const response = await postBusinessDescription(payload);
      set({
        isBusinessDescriptionLoading: false,
        postResponseData: response?.data,
      });
      setSuccess(response?.data?.message || 'Success');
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
  postBusiness: async (payload, message) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      if (message) set({ isBusinessLoading: true });
      const response = await postBusiness(payload);
      set({
        isBusinessLoading: false,
        businessData: response?.data,
      });
      if (message) {
        set({
          existModal: true,
        });
        get().getBusinessList({});
        setSuccess(message);
      }
    } catch (error) {
      set({
        isBusinessLoading: false,
        errorMessage: error?.data?.message || error.message,
      });
      setError(error?.data?.message || 'Something went wrong!');
    }
  },
  patchBusiness: async (id, payload, message) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ isBusinessLoading: true });
      const response = await patchBusiness(id, payload);
      set({
        isBusinessLoading: false,
        businessData: response?.data,
        existModal: true,
      });
      setSuccess(response?.data?.message || message);
      get().getBusinessList({});
    } catch (error) {
      set({
        isBusinessLoading: false,
        errorMessage: error?.data?.message || error.message,
      });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },
  getByIdBusiness: async (id) => {
    const { setError } = toastStore.getState();
    try {
      set({ isGetByIdLoading: true });
      const response = await getByIdBusiness(id);
      set({
        isGetByIdLoading: false,
        businessDetail: response?.data?.businessDetails,
      });
    } catch (error) {
      set({
        isGetByIdLoading: false,
        errorMessage: error?.data?.message || error.message,
      });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },
  deleteBusiness: async (id) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ isDeleteLoading: true });
      await deleteBusiness(id);
      set({ isDeleteLoading: false, exitModal: true });
      setSuccess('Business deleted successfully');
      get().getBusinessList({});
    } catch (error) {
      set({ isDeleteLoading: false });
      setError(error?.data?.message || 'Something went wrong!');
    }
  },
}));

export default businessStore;
