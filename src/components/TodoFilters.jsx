const FILTERS = [
  { key: 'all', label: 'Все' },
  { key: 'active', label: 'Активные' },
  { key: 'completed', label: 'Выполненные' },
];

function TodoFilters({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}) {
  return (
    <div className="todo-filters-bar">
      <div className="todo-filters">
        {FILTERS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`filter-btn${filter === item.key ? ' active' : ''}`}
            onClick={() => onFilterChange(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="todo-stats">
        <span>Осталось: {activeCount}</span>
        {completedCount > 0 && (
          <button
            type="button"
            className="clear-completed-btn"
            onClick={onClearCompleted}
          >
            Очистить выполненные
          </button>
        )}
      </div>
    </div>
  );
}

export default TodoFilters;
