import { useState } from 'react';

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (trimmed) {
      onEdit(todo.id, trimmed);
    } else {
      setDraft(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setDraft(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <li className="todo-item">
      <div className="todo-item-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        {isEditing ? (
          <input
            type="text"
            className="todo-edit-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span
            className={`todo-text${todo.completed ? ' completed' : ''}`}
            onDoubleClick={() => {
              setDraft(todo.text);
              setIsEditing(true);
            }}
            title="Двойной клик для редактирования"
          >
            {todo.text}
          </span>
        )}
      </div>

      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
      >
        Удалить
      </button>
    </li>
  );
}

export default TodoItem;
