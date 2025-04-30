import { create } from 'zustand';
import {
  changePassword,
  forgotPasswordService,
  getUserById,
  getUserList,
  patchUser,
  ResetPassword,
  signUpUser,
  VerifyOtp,
} from '../service/user.js';
import toastStore from './toastReducer';

const userStore = create((set, get) => ({
  userGetData: [],
  userDetail: {},
  userById: {},
  isLoading: false,
  userByIdLoading: false,
  isGetLoading: false,
  errorMessage: null,
  exitModal: false,
  patchUserLoading: false,
  resetLoading: false,
  signUpLoading: false,
  fgtLoading: false,
  verifyLoading: false,

  signUp: async (data, cb) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ signUpLoading: true });
      const response = await signUpUser(data);
      if (response?.status === 200) {
        set({ signUpLoading: false });
        setSuccess(response?.data?.message);
        cb && cb();
      } else {
        set({
          signUpLoading: false,
          errorMessage: response?.message || 'Something went wrong!',
        });
        setError(response?.message || 'Something went wrong!');
      }
    } catch (error) {
      set({
        signUpLoading: false,
        errorMessage:
          error?.response?.data?.message ||
          error?.data?.message ||
          'Something went wrong!',
      });
      setError(
        error?.response?.data?.message ||
          error?.data?.message ||
          'Something went wrong!'
      );
    }
  },

  getUser: async (params = {}) => {
    const { setError } = toastStore.getState();
    try {
      set({ isGetLoading: true });

      const response = await getUserList(params);
      set({ userGetData: response.data, isGetLoading: false });
    } catch (error) {
      set({ isGetLoading: false });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },

  getUserById: async (id) => {
    const { setError } = toastStore.getState();
    try {
      set({ userByIdLoading: true });
      const response = await getUserById(id);
      set({ userDetail: response?.data, userByIdLoading: false });
    } catch (error) {
      set({ userByIdLoading: false });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },

  patchUser: async (id, payload, message, cb) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ patchUserLoading: true });
      const response = await patchUser(id, payload);
      set({ patchUserLoading: false, exitModal: true });
      setSuccess(
        message || response?.data?.message || 'Category updated successfully'
      );
      get().getUser({});
      get().getUserById(id);
      cb && cb();
    } catch (error) {
      set({ patchUserLoading: false });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },

  deleteUser: async ({ id, data }) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ isLoading: true });
      await patchUser(id, data);
      set({ isLoading: false, exitModal: true });
      setSuccess('Category deleted successfully');
      get().getUser({});
    } catch (error) {
      set({ isLoading: false });
      setError(error?.response?.data?.message || 'Something went wrong!');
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
      const errorMessage =
        err?.data?.message || err?.message || 'Something went wrong!';
      setError(errorMessage);
    }
  },

  // forgot password
  forgotPassword: async (data) => {
    const { setError, setSuccess } = toastStore.getState();
    try {
      set({ fgtLoading: true });

      const response = await forgotPasswordService(data);
      set({ fgtLoading: false });
      setSuccess(response?.data?.message);
    } catch (err) {
      set({ fgtLoading: false });
      const errorMessage =
        err?.data?.message || err?.message || 'Something went wrong!';
      setError(errorMessage);
    }
  },

  ResetPassword: async ({ token, password }, cb) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ resetLoading: true });
      const response = await ResetPassword(token, password);
      set({ resetLoading: false, exitModal: true });
      setSuccess(response?.data?.message);
      cb && cb();
    } catch (error) {
      set({ resetLoading: false });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },

  VerifyOtp: async ({ token, otp }, cb) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ verifyLoading: true });
      const response = await VerifyOtp(token, otp);
      set({ verifyLoading: false, exitModal: true });
      setSuccess(response?.data?.message);
      cb && cb();
    } catch (error) {
      set({ verifyLoading: false });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },
}));

export default userStore;
