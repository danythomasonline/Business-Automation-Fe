import { create } from 'zustand';
import toastStore from './toastReducer';
import { getDashboardCounts } from '../service/dashboard';

const { setError } = toastStore.getState();
const dashboardStore = create((set) => ({
  dashboardData: null,
  dashboardLoading: false,
  getDashboardData: async () => {
    try {
      set({ dashboardLoading: true });
      const response = await getDashboardCounts();
      console.log('response', response);
      if (response?.status === 200) {
        const dashboardData = response.data?.data;
        set({
          dashboardData,
          dashboardLoading: false,
        });
      } else setError(response?.message || 'Something went wrong.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Something went wrong.');
      set({
        dashboardLoading: false,
      });
    }
  },
}));

export default dashboardStore;
