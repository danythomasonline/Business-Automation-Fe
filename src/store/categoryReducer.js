import { create } from 'zustand';
import axiosGateway from '../config/serviceConfig';
import toastStore from './toastReducer';
import {
  getCategoryById,
  getCategoryList,
  patchCategory,
  postCategory,
} from '../service/category';

const categoryStore = create((set, get) => ({
  categoryGetData: [],
  categoryDetail: {},
  categoryByIdData: {},
  isLoading: false,
  isGetLoading: false,
  errorMessage: null,
  exitModal: false,
  isGetByIdLoading: false,
  isDeleteLoading: false,

  // POST: Add Category
  postCategory: async (payload) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ isLoading: true });
      const response = await postCategory(payload);
      set({ isLoading: false, exitModal: true });
      setSuccess(response?.data?.message || 'Category added successfully');
      get().getCategory({});
    } catch (error) {
      set({
        isLoading: false,
        errorMessage: error?.response?.data?.message || error.message,
      });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },

  // GET: Category List
  getCategory: async (params = {}) => {
    const { setError } = toastStore.getState();
    try {
      set({ isGetLoading: true });

      const response = await getCategoryList(params);
      set({ categoryGetData: response.data, isGetLoading: false });
    } catch (error) {
      set({ isGetLoading: false });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },

  // GET: Category By ID
  getCategoryById: async (id) => {
    const { setError } = toastStore.getState();
    try {
      set({ isGetByIdLoading: true });
      const response = await getCategoryById(id);
      set({ categoryDetail: response.data, isGetByIdLoading: false });
    } catch (error) {
      set({ isGetByIdLoading: false });
      setError(error?.data?.message || 'Something went wrong!');
    }
  },

  // PATCH: Update Category
  patchCategory: async (id, payload, message) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ isLoading: id });
      const response = await patchCategory(id, payload);
      set({ isLoading: false, exitModal: true });
      setSuccess(
        message || response?.data?.message || 'Category updated successfully'
      );
      get().getCategory({});
    } catch (error) {
      set({ isLoading: false });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },

  // DELETE: Category
  deleteCategory: async ({ id, data }) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ isDeleteLoading: true });
      await patchCategory(id, data);
      set({ isDeleteLoading: false, exitModal: true });
      setSuccess('Category deleted successfully');
      get().getCategory({});
    } catch (error) {
      set({ isDeleteLoading: false });
      setError(error?.data?.message || 'Something went wrong!');
    }
  },
}));

export default categoryStore;
