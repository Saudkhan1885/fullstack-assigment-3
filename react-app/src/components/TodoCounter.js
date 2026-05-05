import React from 'react';

function TodoCounter({ total, completed }) {
  return (
    <div className="stats-container">
      <p>Total Tasks: <span>{total}</span></p>
      <p>Completed: <span>{completed}</span></p>
    </div>
  );
}

export default TodoCounter;