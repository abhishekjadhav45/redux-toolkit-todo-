import { useSelector, useDispatch } from 'react-redux'
import { setFilter, clearCompleted } from '../features/todo/TodoSlice'

function TodoFilter() {
  const { todos, filter } = useSelector((state) => state)
  const dispatch = useDispatch()

  const activeCount = todos.filter((todo) => !todo.completed).length
  const completedCount = todos.filter((todo) => todo.completed).length

  return (
    <div className="filter-container">
      <div className="filter-stats">
        <span className="stat-item">
          <strong>{activeCount}</strong> active
        </span>
        <span className="stat-item">
          <strong>{completedCount}</strong> completed
        </span>
      </div>

      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => dispatch(setFilter('all'))}
        >
          All
        </button>
        <button
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => dispatch(setFilter('active'))}
        >
          Active
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => dispatch(setFilter('completed'))}
        >
          Completed
        </button>
      </div>

      {completedCount > 0 && (
        <button
          className="clear-completed-btn"
          onClick={() => dispatch(clearCompleted())}
        >
          Clear Completed
        </button>
      )}
    </div>
  )
}

export default TodoFilter
