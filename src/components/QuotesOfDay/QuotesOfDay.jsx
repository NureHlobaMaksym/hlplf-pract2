import React from 'react';
import { useQuotesOfDay } from './useQuotesOfDay';
import './QuotesOfDay.css';

function QuotesOfDay() {
  const { quote, error, loading, loadRandomQuote } = useQuotesOfDay();

  return (
    <div className="quotes-widget">
      <p className="task-description">
        `fetch` + `JSON.parse()` + випадковий вибір цитати з масиву.
      </p>

      {loading && <p>Завантаження...</p>}

      {quote && (
        <blockquote className="quote-block" aria-live="polite">
          <p>“{quote.text}”</p>
          <cite>{quote.author}</cite>
        </blockquote>
      )}

      {error && <p className="error-text">{error}</p>}

      <button type="button" onClick={loadRandomQuote}>
        Показати іншу цитату
      </button>
    </div>
  );
}

export default QuotesOfDay;
