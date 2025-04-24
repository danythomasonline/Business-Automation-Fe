import { create } from 'zustand';
import { changePassword, forgotPasswordService, getUserById, getUserList, patchUser } from '../service/user.js';
import toastStore from './toastReducer';

const userStore = create((set, get) => ({
    userGetData: [],
    userDetail: {},
    userById: {},
    isLoading: false,
    isGetLoading: false,
    errorMessage: null,
    exitModal: false,
    patchUserLoading: false,

    getUser: async (params = {}) => {
        const { setError } = toastStore.getState();
        try {
            set({ isGetLoading: true });

            const response = await getUserList(params);
            set({ userGetData: response.data, isGetLoading: false });
        } catch (error) {
            set({ isGetLoading: false });
            setError(error?.data?.message || 'Something went wrong!');
        }
    },

    getUserById: async (id) => {
        const { setError } = toastStore.getState();
        try {
            set({ isLoading: true });
            const response = await getUserById(id);
            set({ userDetail: response?.data, isLoading: false });
        } catch (error) {
            set({ isLoading: false });
            setError(error?.data?.message || 'Something went wrong!');
        }
    },

    patchUser: async (id, payload, message) => {
        const { setSuccess, setError } = toastStore.getState();
        try {
            set({ patchUserLoading: id });
            const response = await patchUser(id, payload);
            set({ patchUserLoading: false, exitModal: true });
            setSuccess(message || response?.data?.message || 'User updated successfully');
            get().getUser({});
            get().getUserById(id);
        } catch (error) {
            set({ patchUserLoading: false });
            setError(error?.data?.message || 'Something went wrong!');
        }
    },

    deleteUser: async ({ id, data }) => {
        const { setSuccess, setError } = toastStore.getState();
        try {
            set({ isLoading: true });
            const response = await patchUser(id, data);
            set({ isLoading: false, exitModal: true });
            setSuccess('Category deleted successfully');
            get().getUser({});
        } catch (error) {
            set({ isLoading: false });
            setError(error?.data?.message || 'Something went wrong!');
        }
    },

    // Change password
    updatePassword: async (data) => {
        const { setError, setSuccess } = toastStore.getState();
        try {
            set({ isLoading: true });

            const response = await changePassword(data);
            set({ isLoading: false });
            setSuccess(response?.data?.message);
        } catch (err) {
            set({ isLoading: false });
            const errorMessage = err?.data?.message || err?.message || 'Something went wrong!';
            setError(errorMessage);
        }
    },

    // forgot password
    forgotPassword: async (data) => {
        const { setError, setSuccess } = toastStore.getState();
        try {
            set({ isLoading: true });

            const response = await forgotPasswordService(data);
            set({ isLoading: false });
            setSuccess(response?.data?.message);
        } catch (err) {
            set({ isLoading: false });
            const errorMessage = err?.data?.message || err?.message || 'Something went wrong!';
            setError(errorMessage);
        }
    },
}));

export default userStore;
