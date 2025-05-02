/* eslint-disable no-unsafe-optional-chaining */
import { create } from 'zustand';
import toastStore from './toastReducer';
import {
  deleteBusiness,
  getBusinessDescription,
  getBusinessList,
  getByIdBusiness,
  getPlanOfAction,
  getLogo,
  patchBusiness,
  postBusiness,
  postBusinessDescription,
  putPlanOfAction,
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
  isLoadingPlanOfAction: false,
  businessList: [],
  isDeleteLoading: false,
  getIsLogo: false,
  logoResponse: {},
  postBusinessData: {},
  PlanOfActionData: [],
  putPlanOfActionRespones: {},
  isLoadingPutPlanOfAction: false,

  getBusinessList: async (params) => {
    const { setError } = toastStore.getState();
    try {
      set({ isLoading: true });

      // Fetch the business list data
      const response = await getBusinessList({ params });

      set((state) => ({
        businessList: {
          count: response?.data?.data?.total,
          rows:
            params.page === 1
              ? response?.data?.data?.rows // Replace on first page
              : [
                  ...(state.businessList?.rows || []),
                  ...response?.data?.data?.rows,
                ], // Append on subsequent pages
        },
        isLoading: false,
      }));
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
  getLogo: async (payload) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ getIsLogo: true });
      const response = await getLogo(payload);
      set({
        getIsLogo: false,
        logoResponse: response?.data,
      });
      setSuccess(response?.data?.message || 'Success');
    } catch (error) {
      set({
        getIsLogo: false,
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
        postBusinessData: response?.data,
      });
      if (message) {
        set({
          existModal: true,
        });
        get().getBusinessList({ page: 1, limit: 6 });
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
      get().getBusinessList({ page: 1, limit: 6 });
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
      get().getBusinessList({ page: 1, limit: 6 });
    } catch (error) {
      set({ isDeleteLoading: false });
      setError(error?.data?.message || 'Something went wrong!');
    }
  },
  getPlanOfAction: async (id) => {
    const { setError } = toastStore.getState();
    try {
      set({ isLoadingPlanOfAction: true });
      const response = await getPlanOfAction(id);
      set({
        isLoadingPlanOfAction: false,
        PlanOfActionData: response?.data?.data,
      });
    } catch (error) {
      set({
        isLoadingPlanOfAction: false,
        errorMessage: error?.data?.message || error.message,
      });
      setError(error?.data?.message || 'Something went wrong!');
    }
  },
  putPlanOfAction: async ({ id, isMarked, itemId }) => {
    const { setError } = toastStore.getState();
    try {
      set({ isLoadingPutPlanOfAction: true });
      const response = await putPlanOfAction(id, isMarked);
      set({
        isLoadingPutPlanOfAction: false,
        putPlanOfActionRespones: response,
      });
      get().getPlanOfAction(itemId);
    } catch (error) {
      set({
        isLoadingPutPlanOfAction: false,
        errorMessage: error?.data?.message || error.message,
      });
      setError(error?.data?.message || 'Something went wrong!');
    }
  },
}));

export default businessStore;
