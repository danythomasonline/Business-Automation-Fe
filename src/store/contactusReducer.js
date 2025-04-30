import { create } from 'zustand';
import { postContact } from '../service/contact';
import toastStore from './toastReducer';

const ContactStore = create((set, get) => ({
  isLoading: false,
  errorMessage: null,

  // POST CONTACT US
  postContactUs: async (payload) => {
    const { setSuccess, setError } = toastStore.getState();
    try {
      set({ isLoading: true });
      const response = await postContact(payload);
      set({ isLoading: false });
      setSuccess(response?.data?.message || 'Contact added successfully');
    } catch (error) {
      set({
        isLoading: false,
        errorMessage: error?.response?.data?.message || error.message,
      });
      setError(error?.response?.data?.message || 'Something went wrong!');
    }
  },
}));

export default ContactStore;
