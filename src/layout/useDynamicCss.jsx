import { useEffect } from 'react';

export function useDynamicCss(paths) {
  useEffect(() => {
    const cssModules = import.meta.glob('/src/styles/**/**/*.scss');
    const addedStyleElements = [];

    async function loadStyles() {
      for (const path of paths) {
        const load = cssModules[path];
        if (load) {
          const module = await load();
          if (module?.default) {
            const style = document.createElement('style');
            style.textContent = module.default;
            style.dataset.dynamicCss = path;
            document.head.appendChild(style);
            addedStyleElements.push(style);
          }
        } else {
          console.warn(`CSS not found: ${path}`);
        }
      }
    }

    loadStyles();

    return () => {
      addedStyleElements.forEach((style) => {
        document.head.removeChild(style);
      });
    };
  }, [paths]);
}
