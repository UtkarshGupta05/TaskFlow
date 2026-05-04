export default function FilterBar({ currentFilter, setFilter, stats, onClearCompleted }) {
  const filters = ['All', 'Active', 'Completed'];

  return (
    <div className="filter-bar">
      <div className="filter-stats">
        <span className="stat-badge">{stats.active} tasks left</span>
      </div>
      
      <div className="filter-tabs">
        {filters.map(filter => (
          <button
            key={filter}
            className={`filter-tab ${currentFilter === filter ? 'active' : ''}`}
            onClick={() => setFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {stats.completed > 0 ? (
        <button className="clear-completed-btn" onClick={onClearCompleted}>
          Clear completed
        </button>
      ) : (
        <div className="placeholder-btn"></div>
      )}
    </div>
  );
}
