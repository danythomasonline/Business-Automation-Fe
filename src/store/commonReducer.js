import { create } from 'zustand';
import {
  getAllCategoryList,
  getSubCategoryByCategory,
} from '../service/common';
import toastStore from './toastReducer';

const CommonStore = create((set, get) => ({
  categoryData: [],
  isLoading: false,
  errorMessage: null,
  exitModal: true,
  isSubCategoryLoading: false,
  subCategoryData: [],
  // GET: Category List
  getAllCategory: async () => {
    const { setError } = toastStore.getState();
    try {
      set({ isLoading: true });

      const response = await getAllCategoryList();
      set({ categoryData: response.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },
  getSubCategoryByCategory: async (id) => {
    const { setError } = toastStore.getState();
    try {
      set({ isSubCategoryLoading: true });
      const response = await getSubCategoryByCategory(id);
      set({ subCategoryData: response.data, isSubCategoryLoading: false });
    } catch (error) {
      set({ isSubCategoryLoading: false });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },
}));

export default CommonStore;
