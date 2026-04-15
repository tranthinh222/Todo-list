# 📋 To-Do List App

A modern, responsive task management application built with HTML, CSS, and JavaScript. Features include dark mode, progress tracking, and persistent data storage.

## ✨ Features

- ✅ **Add Tasks** - Add tasks with a click or by pressing Enter
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📊 **Progress Bar** - Visual representation of task completion
- 💾 **Auto-Save** - Tasks are automatically saved to localStorage
- ✓ **Mark Complete** - Click tasks to mark them as done
- ❌ **Delete Tasks** - Remove tasks you no longer need
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- ⌨️ **Keyboard Support** - Press Enter to add tasks quickly

## 🚀 Quick Start

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start adding tasks!

### File Structure

```
TO-DO LIST/
├── index.html          # Main HTML file
├── style.css           # Styling and Dark Mode CSS
├── script.js           # JavaScript functionality
├── images/             # Icon images folder
│   └── icon.png
└── README.md           # This file
```

## 📖 How to Use

### Adding a Task

1. Type your task in the input field
2. Either:
   - Click the "Add" button, OR
   - Press **Enter** on your keyboard (faster!)

### Marking Tasks Complete

- Click on any task in the list to mark it as complete (crossed out)
- Click again to unmark

### Deleting a Task

- Hover over a task
- Click the **×** button on the right

### Enabling Dark Mode

- Click the 🌙 button in the top-right corner
- Your preference is automatically saved

### Tracking Progress

- The progress bar below the title shows what percentage of tasks you've completed
- It updates automatically as you add, complete, or delete tasks

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Styling with CSS Variables and Flexbox
- **JavaScript (ES6+)** - Dynamic functionality
- **localStorage API** - Data persistence

## 💾 Data Persistence

Your tasks and theme preference are automatically saved to your browser's localStorage. This means:

- Tasks persist even after closing the browser
- Your dark mode preference is remembered
- No account or internet connection required

## 🎨 Customization

### Change Button Color

Edit `style.css` and find:

```css
:root {
  --btn-color: #ff5945;
}
```

### Modify Primary Color

Change the gradient in `.container`:

```css
background: linear-gradient(135deg, #153677, #4e085f);
```

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Keyboard Shortcuts

| Shortcut     | Action                        |
| ------------ | ----------------------------- |
| **Enter**    | Add new task                  |
| **Click**    | Mark task complete/incomplete |
| **Click ×**  | Delete task                   |
| **Click 🌙** | Toggle Dark Mode              |

## 🎯 Performance

- Lightweight and fast
- No external dependencies
- Optimized animations
- Instant local storage access

## 📱 Responsive Breakpoints

- **Mobile:** 320px and up
- **Tablet:** 768px and up
- **Desktop:** 1024px and up

## 🔒 Privacy

- All data is stored locally on your device
- No data is sent to any server
- No tracking or analytics
- 100% private

## 🚀 Future Enhancements

Potential features for future versions:

- Task categories/tags
- Due dates and reminders
- Task editing capability
- Export/Import functionality
- Drag-and-drop reordering
- Multiple task lists

## 📄 License

This project is open source and available for personal and educational use.

## 👨‍💻 Author

Created as a learning project for web development.

## 💡 Tips

1. **Use Enter key** - It's faster than clicking the Add button
2. **Monitor Progress** - The progress bar helps you stay motivated
3. **Dark Mode at Night** - Use dark mode to reduce eye strain
4. **Backup Important Tasks** - Consider taking screenshots of important tasks

## 🐛 Troubleshooting

### Tasks are disappearing

- Make sure you're not using Incognito/Private mode
- Check if your browser allows localStorage
- Try refreshing the page (Ctrl+R or Cmd+R)

### Dark Mode not saving

- Refresh the page
- Clear browser cache and try again
- Ensure cookies and storage are enabled

### Progress bar not updating

- Refresh the page
- Try clearing cache
- Make sure JavaScript is enabled

## 📞 Support

If you encounter any issues:

1. Refresh the page (Ctrl+R)
2. Clear browser cache
3. Try a different browser
4. Check browser console for errors (F12)

---

**Enjoy organizing your tasks! 🎉**
