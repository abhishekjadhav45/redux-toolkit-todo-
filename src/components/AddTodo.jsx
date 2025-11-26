import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/TodoSlice'

function AddTodo() {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const dispatch = useDispatch()

  const addTodoHandler = (e) => {
    e.preventDefault()
    
    if (!input.trim()) {
      setError('Please enter a task')
      return
    }
    
    if (input.trim().length < 3) {
      setError('Task must be at least 3 characters')
      return
    }

    dispatch(addTodo(input.trim()))
    setInput('')
    setError('')
  }

  return (
    <div className="add-todo-container">
      <form onSubmit={addTodoHandler} className="add-todo-form">
        <input
          type="text"
          className={`todo-input ${error ? 'input-error' : ''}`}
          placeholder="What needs to be done?"
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            setError('')
          }}
          maxLength={200}
        />
        <button type="submit" className="add-btn">
          Add Task
        </button>
      </form>
      {error && <div className="error-message">{error}</div>}
    </div>
  )
}

export default AddTodo