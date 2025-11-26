import './App.css'
import AddTodo from './components/AddTodo'
import Todo from './components/Todo'
import TodoFilter from './components/TodoFilter'

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>My Todo List</h1>
        <p className="app-subtitle">Stay organized, get things done</p>
      </header>
      
      <main className="app-main">
        <AddTodo />
        <TodoFilter />
        <Todo />
      </main>

      <footer className="app-footer">
        <p>Built with React + Redux Toolkit</p>
      </footer>
    </div>
  )
}

export default App
