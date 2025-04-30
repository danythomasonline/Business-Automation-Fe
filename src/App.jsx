import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Toaster, toast } from 'sonner';
import toastStore from './store/toastReducer';
import moment from 'moment';
import userStore from './store/userReducer';
import { getItem } from './helpers/localStorage';
window.moment = moment; // Makes moment available globally

function App() {
  const { getUserById } = userStore();
  const authData = JSON.parse(getItem('authData'));
  const { success, error, resetToast } = toastStore();
  useEffect(() => {
    if (success) toast.success(success, { onDismiss: resetToast() });
    if (error) toast.error(error, { onDismiss: resetToast() });
  }, [success, error]);

  useEffect(() => {
    if (authData?.id) {
      getUserById(authData?.id);
    }
  }, []);

  return (
    <>
      <Toaster
        duration={3000}
        closeButton
        richColors
        position="top-right"
        toastOptions={{ style: { fontSize: '13px' } }}
      />
      <Outlet />
    </>
  );
}

export default App;
