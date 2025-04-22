import { create } from 'zustand';
import { getAllCategoryList } from '../service/common';
import toastStore from './toastReducer';

const CommonStore = create((set, get) => ({
    categoryData: [],
    isLoading: false,
    errorMessage: null,
    exitModal: true,

    // GET: Category List
    getAllCategory: async () => {
        const { setError } = toastStore.getState();
        try {
            set({ isLoading: true });

            const response = await getAllCategoryList();
            set({ categoryData: response.data, isLoading: false });
        } catch (error) {
            set({ isGetLoisLoadingading: false });
            setError(error?.response?.data?.message || 'Something went wrong!');
        }
    },
}));

export default CommonStore;
