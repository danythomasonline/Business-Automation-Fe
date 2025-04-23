// useFacebookSDK.js
import { useEffect, useState } from 'react';

const useFacebookSDK = (appId, version = 'v20.0') => {
  const [isSdkLoaded, setIsSdkLoaded] = useState(false);

  useEffect(() => {
    // Check if the SDK script is already present
    if (document.getElementById('facebook-jssdk')) {
      setIsSdkLoaded(true);
      return;
    }

    // Load the Facebook SDK script
    const script = document.createElement('script');
    script.id = 'facebook-jssdk';
    script.src = 'https://connect.facebook.net/en_US/sdk.js';
    script.async = true;
    script.onload = () => {
      window.FB.init({
        appId,
        cookie: true,
        xfbml: false,
        version,
      });
      setIsSdkLoaded(true);
    };
    document.body.appendChild(script);
  }, [appId, version]);

  return isSdkLoaded;
};

export default useFacebookSDK;
