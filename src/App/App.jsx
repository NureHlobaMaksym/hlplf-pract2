import React, { useRef } from 'react';
import QuotesOfDay from '../components/QuotesOfDay/QuotesOfDay';
import JsonVisualizer from '../components/JsonVisualizer/JsonVisualizer';
import ChatRoomsApp from '../components/ChatRoomsApp/ChatRoomsApp';
import AccessibilityPanel from '../components/AccessibilityPanel/AccessibilityPanel';
import { useApp } from './useApp';
import './App.css';

function App() {
  const { a11y, setA11y, appClassName } = useApp();
  const mainRef = useRef(null);

  const handleSkipToContent = (event) => {
    event.preventDefault();
    mainRef.current?.focus();
  };

  return (
    <div className={appClassName}>
      <button type="button" className="skip-link" onClick={handleSkipToContent}>
        Перейти до головного контенту
      </button>

      <header className="app-header" role="banner">
        <h1>Практична робота №2 (JS + React)</h1>
        <p>Обрано тільки четверті завдання з кожного рівня.</p>
      </header>

      <main id="main-content" ref={mainRef} tabIndex="-1" className="app-main" role="main">
        <section aria-labelledby="level-1-title" className="card">
          <h2 id="level-1-title">Рівень 1 — Завдання 4</h2>
          <QuotesOfDay />
        </section>

        <section aria-labelledby="level-2-title" className="card">
          <h2 id="level-2-title">Рівень 2 — Завдання 4</h2>
          <JsonVisualizer />
        </section>

        <section aria-labelledby="level-3-title" className="card">
          <h2 id="level-3-title">Рівень 3 — Завдання 4</h2>
          <ChatRoomsApp a11y={a11y} />
        </section>

        <section aria-labelledby="level-4-title" className="card">
          <h2 id="level-4-title">Рівень 4 — Завдання 4</h2>
          <AccessibilityPanel a11y={a11y} onChange={setA11y} />
        </section>
      </main>
    </div>
  );
}

export default App;
