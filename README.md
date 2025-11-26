# Professional Todo List Application

![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

A full-featured, production-ready todo list application built with React and Redux Toolkit, demonstrating modern web development best practices and clean architecture.

## 🌟 Live Demo

🔗 [View Live Demo](https://github.com/abhishekjadhav45/redux-toolkit-todo) (Deploy to see live link)

## 🚀 Features

### Core Functionality
- ✅ **Add Tasks** - Create new todo items with validation
- ✏️ **Edit Tasks** - Inline editing with save/cancel options
- ✓ **Toggle Completion** - Mark tasks as complete/incomplete
- 🗑️ **Delete Tasks** - Remove individual tasks
- 🔍 **Filter Tasks** - View All, Active, or Completed tasks
- 🧹 **Clear Completed** - Bulk delete all completed tasks
- 💾 **Data Persistence** - Automatic localStorage sync

### Professional Features
- **Input Validation** - Prevents empty or too-short tasks
- **Error Handling** - User-friendly error messages
- **Empty States** - Contextual messages when no tasks match filter
- **Responsive Design** - Mobile-first, works on all screen sizes
- **Smooth Animations** - Polished UI transitions
- **Keyboard Support** - Enter to save, Escape to cancel editing
- **Task Statistics** - Real-time count of active/completed tasks

## 🛠️ Tech Stack

- **React 19** - Modern functional components with hooks
- **Redux Toolkit** - State management with slices
- **Vite** - Fast build tool and dev server
- **LocalStorage API** - Client-side data persistence
- **CSS3** - Custom styling with animations and gradients

## 📁 Project Structure

```
redux-toolkit-todo/
├── src/
│   ├── app/
│   │   └── store.js              # Redux store configuration
│   ├── features/
│   │   └── todo/
│   │       └── TodoSlice.js      # Todo slice with reducers
│   ├── components/
│   │   ├── AddTodo.jsx           # Add task component
│   │   ├── Todo.jsx              # Task list component
│   │   └── TodoFilter.jsx        # Filter & stats component
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # Application styles
│   ├── main.jsx                  # App entry point
│   └── index.css                 # Global styles
├── package.json
└── README.md
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd redux-toolkit-todo
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 💡 Usage

### Adding a Task
1. Type your task in the input field (minimum 3 characters)
2. Click "Add Task" or press Enter
3. Task appears in the list

### Editing a Task
1. Click the edit icon (pencil) on any task
2. Modify the text in the inline editor
3. Press Enter or click ✓ to save
4. Press Escape or click ✕ to cancel

### Filtering Tasks
- **All** - Shows all tasks
- **Active** - Shows only incomplete tasks
- **Completed** - Shows only completed tasks

### Managing Tasks
- Check the checkbox to mark complete/incomplete
- Click the trash icon to delete a task
- Click "Clear Completed" to remove all completed tasks

## 🎯 Key Implementation Details

### State Management
- Redux Toolkit with a single `todoSlice`
- Actions: `addTodo`, `removeTodo`, `toggleComplete`, `editTodo`, `setFilter`, `clearCompleted`
- Automatic localStorage synchronization on every state change

### Data Persistence
- Tasks are saved to localStorage automatically
- Data persists across browser sessions
- Graceful error handling for localStorage failures

### Validation & Error Handling
- Minimum 3 characters for task text
- Maximum 200 characters
- Empty input prevention
- User-friendly error messages

### Responsive Design
- Mobile-first approach
- Breakpoint at 640px for mobile devices
- Touch-friendly button sizes
- Flexible layouts

## 🔮 Future Enhancements

- [ ] **Dark/Light Mode Toggle** - Theme switching
- [ ] **Drag & Drop** - Reorder tasks
- [ ] **Due Dates** - Add deadlines to tasks
- [ ] **Priority Levels** - High/Medium/Low priority
- [ ] **Categories/Tags** - Organize tasks by category
- [ ] **Search Functionality** - Find tasks quickly
- [ ] **Backend Integration** - REST API with database
- [ ] **User Authentication** - Multi-user support
- [ ] **Task Notes** - Add detailed descriptions
- [ ] **Subtasks** - Nested todo items
- [ ] **Export/Import** - JSON data export
- [ ] **Unit Tests** - Jest + React Testing Library
- [ ] **E2E Tests** - Cypress or Playwright

## 📝 Code Quality

### Best Practices Implemented
- ✅ Functional components with hooks
- ✅ Redux Toolkit for predictable state management
- ✅ Component composition and reusability
- ✅ Separation of concerns (UI vs logic)
- ✅ Consistent naming conventions
- ✅ Clean, readable code structure
- ✅ Error boundaries and validation
- ✅ Accessibility considerations
- ✅ Performance optimizations

### Architecture Highlights
- **Modular Design** - Features organized by domain
- **Scalable Structure** - Easy to add new features
- **Single Source of Truth** - Redux store
- **Immutable Updates** - Redux Toolkit's Immer integration
- **Side Effect Management** - localStorage sync in reducers

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a professional portfolio project demonstrating modern React and Redux Toolkit development.

---

**Note**: This is a resume-worthy project showcasing production-grade code, clean architecture, and industry best practices. Perfect for demonstrating React and Redux skills to potential employers.
