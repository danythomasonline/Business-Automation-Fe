import { create } from 'zustand';
// import axiosGateway from '../config/serviceConfig';
import { getSubCategoryById, getSubCategoryList, patchSubCategory, postSubCategory } from '../service/subCategory';
import toastStore from './toastReducer';

const subCategoryStore = create((set, get) => ({
    subCategoryGetData: [],
    subCategoryDetail: {},
    isLoading: false,
    isGetLoading: false,
    errorMessage: null,
    exitModal: true,

    // POST: Add Category
    postSubCategory: async (payload) => {
        const { setSuccess, setError } = toastStore.getState();
        try {
            set({ isLoading: true });
            const response = await postSubCategory(payload);
            set({ isLoading: false, exitModal: true });
            setSuccess(response?.data?.message || 'Category added successfully');
            get().getSubCategory({});
        } catch (error) {
            set({
                isLoading: false,
                errorMessage: error?.response?.data?.message || error.message,
            });
            setError(error?.response?.data?.message || 'Something went wrong!');
        }
    },

    // GET: Category List
    getSubCategory: async (params = {}) => {
        const { setError } = toastStore.getState();
        try {
            set({ isGetLoading: true });

            const response = await getSubCategoryList(params);
            set({ subCategoryGetData: response.data, isGetLoading: false });
        } catch (error) {
            set({ isGetLoading: false });
            setError(error?.response?.data?.message || 'Something went wrong!');
        }
    },

    // GET: Category By ID
    getSubCategoryById: async (id) => {
        const { setError } = toastStore.getState();
        try {
            set({ isLoading: true });
            const response = await getSubCategoryById(id);
            set({ subCategoryDetail: response.data, isLoading: false });
        } catch (error) {
            set({ isLoading: false });
            setError(error?.response?.data?.message || 'Something went wrong!');
        }
    },

    // PATCH: Update Category
    patchSubCategory: async (id, payload, message) => {
        const { setSuccess, setError } = toastStore.getState();
        try {
            set({ isLoading: true });
            const response = await patchSubCategory(id, payload);
            set({ isLoading: false, exitModal: true });
            setSuccess(message || response?.data?.message || 'Category updated successfully');
            get().getSubCategory({});
        } catch (error) {
            set({ isLoading: false });
            setError(error?.response?.data?.message || 'Something went wrong!');
        }
    },

    // DELETE: Category
    // deleteCategory: async ({ id, data }) => {
    //     const { setSuccess, setError } = toastStore.getState();
    //     try {
    //         set({ isLoading: true });
    //         const response = await patchCategory(id, data);
    //         set({ isLoading: false, exitModal: true });
    //         setSuccess('Category deleted successfully');
    //         get().getSubCategory({});
    //     } catch (error) {
    //         set({ isLoading: false });
    //         setError(error?.response?.data?.message || 'Something went wrong!');
    //     }
    // },
}));

export default subCategoryStore;
