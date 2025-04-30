import { useEffect } from 'react';

const LinkedInPopup = () => {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const error = params.get('error');
    if (window.opener) {
      window.opener.postMessage({ code, error }, window.location.origin);
      window.close();
    }
  }, []);

  return <p>Please wait...</p>;
};

export default LinkedInPopup;
