import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Toaster, toast } from 'sonner';
import toastStore from './store/toastReducer';
import loginStore from './store/loginReducer';

function App() {
  const { success, error, resetToast } = toastStore();
  const { isLoggedIn } = loginStore();
  useEffect(() => {
    if (success) toast.success(success, { onDismiss: resetToast() });
    if (error) toast.error(error, { onDismiss: resetToast() });
  }, [success, error]);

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
