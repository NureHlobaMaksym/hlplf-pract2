import React from 'react';
import { useAccessibilityPanel } from './useAccessibilityPanel';
import './AccessibilityPanel.css';

function AccessibilityPanel({ a11y, onChange }) {
  const { toggle } = useAccessibilityPanel({ onChange });

  return (
    <div>
      <p className="task-description">
        Доповнення за ARIA/WCAG: висока контрастність, збільшений текст, зменшення анімацій,
        `aria-live`, `role="log"`, семантичні регіони та skip-link.
      </p>

      <div className="a11y-controls" role="group" aria-label="Налаштування доступності">
        <button
          type="button"
          className={a11y.highContrast ? 'active' : ''}
          onClick={() => toggle('highContrast')}
          aria-pressed={a11y.highContrast}
        >
          Високий контраст
        </button>

        <button
          type="button"
          className={a11y.largeText ? 'active' : ''}
          onClick={() => toggle('largeText')}
          aria-pressed={a11y.largeText}
        >
          Збільшений текст
        </button>

        <button
          type="button"
          className={a11y.reducedMotion ? 'active' : ''}
          onClick={() => toggle('reducedMotion')}
          aria-pressed={a11y.reducedMotion}
        >
          Менше анімацій
        </button>
      </div>

      <ul className="a11y-checklist">
        <li>Контраст кольорів відповідає high-contrast режиму.</li>
        <li>Усі кнопки та поля мають видимий focus-стан.</li>
        <li>Керування повністю доступне з клавіатури.</li>
        <li>Оновлення чату озвучуються через live-регіони.</li>
      </ul>

      <h3 className="a11y-help-title">Як керувати сторінкою</h3>
      <ul className="a11y-help-list">
        <li>
          Кнопка <kbd>Створити</kbd>: додає нову чат-кімнату.
        </li>
        <li>
          Кнопка <kbd>Відправити</kbd>: надсилає повідомлення в активну кімнату.
        </li>
        <li>
          Кнопка <kbd>Очистити програму</kbd>: очищає кімнати, повідомлення та локальне збереження.
        </li>
        <li>
          Кнопки <kbd>Високий контраст</kbd>, <kbd>Збільшений текст</kbd>, <kbd>Менше анімацій</kbd>: змінюють
          режим доступності.
        </li>
        <li>
          Клавіші <kbd>Tab</kbd>/<kbd>Shift + Tab</kbd>: переміщення між елементами.
        </li>
        <li>
          Клавіша <kbd>Enter</kbd>: активація кнопки або відправка форми.
        </li>
        <li>
          Клавіші <kbd>Ctrl + Enter</kbd> у полі повідомлення: швидка відправка повідомлення.
        </li>
      </ul>
    </div>
  );
}

export default AccessibilityPanel;
