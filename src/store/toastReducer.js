import { create } from 'zustand';

const toastStore = create((set) => ({
  success: '',
  error: '',
  setSuccess: (success) => {
    set({ success });
  },
  setError: (error) => {
    set({ error });
  },
  resetToast: () => set({ success: '', error: '' }),
}));

export default toastStore;
