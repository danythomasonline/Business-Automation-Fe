import { useEffect } from 'react';

export function useDynamicCss(hrefs) {
  useEffect(() => {
    const links = [];

    hrefs.forEach((href) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.type = 'text/css';
      //   link.dataset.dynamic = 'true';
      document.head.appendChild(link);
      links.push(link);
    });

    return () => {
      links.forEach((link) => {
        document.head.removeChild(link);
      });
    };
  }, [hrefs]);
}
