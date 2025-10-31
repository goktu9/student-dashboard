// # MILESTONE 4 - Filter and Sort Controls UI
// +++ It just displays UI and reports user actions (like clicks) back to App.jsx via props.
function StudentControls({
  filterBy,
  onFilterChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortToggle,
}) {
  return (
    <div className="controls">
      {/* +++ Filter Buttons */}
      <div className="filters">
        {/* +++ Dynamically add the 'active' class based on the 'filterBy' prop from App.jsx. */}
        <button
          className={`filter-btn ${filterBy === 'all' ? 'active' : ''}`}
          onClick={() => onFilterChange('all')}
        >
          All Students
        </button>
        <button
          className={`filter-btn ${filterBy === 'pass' ? 'active' : ''}`}
          onClick={() => onFilterChange('pass')}
        >
          Passed Students
        </button>
        <button
          className={`filter-btn ${filterBy === 'fail' ? 'active' : ''}`}
          onClick={() => onFilterChange('fail')}
        >
          Failed Students
        </button>
      </div>

      {/* +++ Search Input (Controlled) */}
      <input
        className="input search"
        placeholder="Search students by name"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {/* +++ Sort Button */}
      <button className="btn sort-btn" onClick={onSortToggle}>
        {/* +++ Dynamically change the button text based on the 'sortBy' prop. */}
        Sort: {sortBy === 'high-low' ? 'High to Low' : 'Low to High'}
      </button>
    </div>
  );
}

export default StudentControls;