import { useMemo, useState } from 'react';

export function useApp() {
  const [a11y, setA11y] = useState({
    highContrast: false,
    largeText: false,
    reducedMotion: false
  });

  const appClassName = useMemo(() => {
    const classes = ['app'];
    if (a11y.highContrast) classes.push('theme-contrast');
    if (a11y.largeText) classes.push('theme-large-text');
    if (a11y.reducedMotion) classes.push('theme-reduced-motion');
    return classes.join(' ');
  }, [a11y]);

  return {
    a11y,
    setA11y,
    appClassName
  };
}
