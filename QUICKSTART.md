# Quick Start Guide

Get your Todo List app running in 60 seconds! ⚡

## 🚀 Super Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the app
npm run dev

# 3. Open http://localhost:5173 in your browser
```

That's it! You're ready to go! 🎉

## 📱 First Steps

### Add Your First Task
1. Type "Buy groceries" in the input field
2. Click "Add Task" or press Enter
3. Your task appears in the list!

### Try These Features
- ✓ Click the checkbox to mark complete
- ✏️ Click the pencil icon to edit
- 🗑️ Click the trash icon to delete
- 🔍 Use filters to view All/Active/Completed
- 🧹 Click "Clear Completed" to remove done tasks

## 🎯 Common Tasks

### Development
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Testing the App
1. Add several tasks
2. Mark some as complete
3. Try filtering
4. Edit a task
5. Refresh the page - data persists!

## 🐛 Troubleshooting

### Port Already in Use?
```bash
# Vite will automatically try the next available port
# Or specify a different port:
npm run dev -- --port 3000
```

### Build Errors?
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Blank Screen?
1. Check browser console (F12)
2. Verify you're on http://localhost:5173
3. Try clearing browser cache
4. Check if localStorage is enabled

## 📚 Next Steps

- Read [README.md](./README.md) for full documentation
- Check [DEPLOYMENT.md](./DEPLOYMENT.md) to deploy your app
- Review [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) for technical details

## 💡 Pro Tips

- **Keyboard Shortcuts**: 
  - Enter = Save edit
  - Escape = Cancel edit
  
- **Data Persistence**: 
  - All tasks saved automatically to localStorage
  - Works offline!
  
- **Mobile Friendly**: 
  - Open on your phone
  - Fully responsive design

## 🎨 Customize

Want to make it yours? Edit these files:

- `src/App.css` - Change colors and styles
- `src/App.jsx` - Modify the header text
- `src/features/todo/TodoSlice.js` - Add new features

## 🚀 Deploy

Ready to share with the world?

```bash
# Build
npm run build

# Deploy to Vercel (easiest)
npm install -g vercel
vercel
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for more options!

## ❓ Need Help?

- Check the [README.md](./README.md)
- Review the code comments
- Open an issue on GitHub

---

**Happy coding! 🎉**
