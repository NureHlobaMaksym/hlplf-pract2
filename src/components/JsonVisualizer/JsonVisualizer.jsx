import React from 'react';
import { useJsonVisualizer } from './useJsonVisualizer';
import './JsonVisualizer.css';

function JsonNode({ label, value, depth = 0 }) {
  const paddingLeft = { paddingLeft: `${depth * 14}px` };

  if (value !== null && typeof value === 'object') {
    const entries = Array.isArray(value)
      ? value.map((item, index) => [index, item])
      : Object.entries(value);

    return (
      <div>
        <div className="json-line" style={paddingLeft}>
          <strong>{label}:</strong> {Array.isArray(value) ? '[масив]' : '{обʼєкт}'}
        </div>
        {entries.map(([childKey, childValue]) => (
          <JsonNode
            key={`${label}-${String(childKey)}`}
            label={String(childKey)}
            value={childValue}
            depth={depth + 1}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="json-line" style={paddingLeft}>
      <strong>{label}:</strong> <span>{String(value)}</span>
    </div>
  );
}

function JsonVisualizer() {
  const { data, error, loading } = useJsonVisualizer();

  return (
    <div>
      <p className="task-description">Візуалізація JSON у деревоподібному форматі.</p>
      {loading && <p>Завантаження...</p>}
      {error && <p className="error-text">{error}</p>}
      {data && (
        <div className="json-tree" role="tree" aria-label="Дерево JSON-даних">
          <JsonNode label="root" value={data} />
        </div>
      )}
    </div>
  );
}

export default JsonVisualizer;
