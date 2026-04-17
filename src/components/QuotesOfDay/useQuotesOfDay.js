import { useEffect, useState } from 'react';

export function useQuotesOfDay() {
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const loadRandomQuote = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch('/data/quotes.json');
      const text = await response.text();
      const data = JSON.parse(text);

      const randomIndex = Math.floor(Math.random() * data.quotes.length);
      setQuote(data.quotes[randomIndex]);
    } catch {
      setError('Не вдалося завантажити цитату.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRandomQuote();
  }, []);

  return {
    quote,
    error,
    loading,
    loadRandomQuote
  };
}
