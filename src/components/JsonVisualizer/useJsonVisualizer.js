import { useEffect, useState } from 'react';

export function useJsonVisualizer() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch('/data/visualizer.json');
        const text = await response.text();
        const parsed = JSON.parse(text);
        setData(parsed);
      } catch {
        setError('Помилка завантаження JSON для візуалізації.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return {
    data,
    error,
    loading
  };
}
