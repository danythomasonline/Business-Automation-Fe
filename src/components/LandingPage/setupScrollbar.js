import { useEffect, useRef } from 'react';
import $ from './jquery-global';

// Attach plugin side effects globally
import 'malihu-custom-scrollbar-plugin/jquery.mCustomScrollbar.js';
import 'malihu-custom-scrollbar-plugin/jquery.mCustomScrollbar.css';
import 'jquery-mousewheel'; // required dependency

const useCustomScrollbar = (options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    console.log(typeof $().mCustomScrollbar === 'function');
    const $el = $(ref.current);

    if (typeof $el.mCustomScrollbar === 'function') {
      $el.mCustomScrollbar({
        theme: 'light',
        axis: 'y',
        setHeight: 613,
        ...options,
      });
    } else {
      console.error('🛑 mCustomScrollbar is not available on:', $el);
    }

    return () => {
      if (typeof $el.mCustomScrollbar === 'function') {
        $el.mCustomScrollbar('destroy');
      }
    };
  }, [options]);

  return ref;
};

export default useCustomScrollbar;
