export function useAccessibilityPanel({ onChange }) {
  const toggle = (key) => {
    onChange((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return { toggle };
}
