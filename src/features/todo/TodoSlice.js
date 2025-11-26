import { createSlice, nanoid } from '@reduxjs/toolkit'

// Load todos from localStorage
const loadFromLocalStorage = () => {
  try {
    const serializedState = localStorage.getItem('todos')
    if (serializedState === null) {
      return []
    }
    return JSON.parse(serializedState)
  } catch (err) {
    console.error('Error loading from localStorage:', err)
    return []
  }
}

const initialState = {
  todos: loadFromLocalStorage(),
  filter: 'all', // all, active, completed
}

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        text: action.payload,
        completed: false,
        createdAt: new Date().toISOString(),
      }
      state.todos.push(todo)
      // Save to localStorage
      localStorage.setItem('todos', JSON.stringify(state.todos))
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload)
      localStorage.setItem('todos', JSON.stringify(state.todos))
    },
    toggleComplete: (state, action) => {
      const todo = state.todos.find((todo) => todo.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
        localStorage.setItem('todos', JSON.stringify(state.todos))
      }
    },
    editTodo: (state, action) => {
      const { id, text } = action.payload
      const todo = state.todos.find((todo) => todo.id === id)
      if (todo) {
        todo.text = text
        localStorage.setItem('todos', JSON.stringify(state.todos))
      }
    },
    setFilter: (state, action) => {
      state.filter = action.payload
    },
    clearCompleted: (state) => {
      state.todos = state.todos.filter((todo) => !todo.completed)
      localStorage.setItem('todos', JSON.stringify(state.todos))
    },
  },
})

export const {
  addTodo,
  removeTodo,
  toggleComplete,
  editTodo,
  setFilter,
  clearCompleted,
} = todoSlice.actions

export default todoSlice.reducer