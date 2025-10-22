# Modern Todo App

cd todo-app-

## Features

- Add new tasks quickly with Enter key or button
- Mark tasks as complete or incomplete
- Delete tasks you no longer need
- See how many tasks you have left
- Your tasks are saved automatically (even after closing the browser)
- Works great on both mobile and desktop
- Clean design with smooth animations
- Built with React Hooks only (no class components)

## Getting Started

### What You Need

- Node.js (version 14 or higher)
- npm or yarn

### How to Run

1. Clone this repository
```bash
   git clone https://github.com/Abdulrahmankhan05/todo-app-reacthooks.git
   cd todo-app-reacthooks
```

2. Install the required packages
```bash
   npm install
```

3. Start the app
```bash
   npm start
```

4. Open your browser and go to http://localhost:3000

## Project Structure
```
todo-app-reacthooks/
├── public/
│   ├── favicon.ico
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── TodoItem.js      # Single todo item
│   │   └── TodoList.js      # List of all todos
│   ├── App.js               # Main app with state management
│   ├── App.css              # All styles
│   ├── index.js             # Entry point
│   └── index.css            # Global styles
├── package.json
└── README.md
```

## How It Works

### Main Technologies

- React 18.x for building the user interface
- React Hooks (useState and useEffect) for managing state
- localStorage for saving data in your browser
- Pure CSS for styling (no external libraries)

### Component Breakdown

**App.js** - The main component that:
- Keeps track of all todos using useState
- Handles adding, completing, and deleting todos
- Saves everything to localStorage using useEffect
- Sends data to child components

**TodoList.js** - Shows the list of todos or a message when empty

**TodoItem.js** - Shows each individual todo with a checkbox and delete button

### React Hooks Used

**useState** - Manages the todos and input field
```javascript
const [todos, setTodos] = useState(() => {
  const savedTodos = localStorage.getItem('todos');
  return savedTodos ? JSON.parse(savedTodos) : [];
});
```

**useEffect** - Automatically saves todos to localStorage
```javascript
useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos));
}, [todos]);
```

### How localStorage Works

1. When you first open the app, it checks localStorage for saved todos
2. Every time you add, complete, or delete a todo, it saves to localStorage
3. Your todos stay saved even when you close the browser

Data is stored like this:
```javascript
[
  { id: 1234567890, text: "Buy groceries", completed: false },
  { id: 1234567891, text: "Finish project", completed: true }
]
```

## Design

- Purple gradient background
- White card layout with shadow
- Smooth animations when adding or removing tasks
- Responsive design that adapts to screen size
- Custom styled checkboxes

## Commands
```bash
npm start          # Run the app locally
npm run build      # Build for production
npm test           # Run tests
```

## Build for Production
```bash
npm run build
```

This creates an optimized version in the build folder ready to deploy.

## Contributing

Want to improve this project? Here's how:

1. Fork this repository
2. Create a new branch for your changes
3. Make your changes and commit them
4. Push to your branch
5. Open a Pull Request

## Ideas for Future Updates

- Add filters to show all, active, or completed tasks
- Let users edit existing tasks
- Add due dates
- Drag and drop to reorder tasks
- Dark mode
- Export tasks to a file
- Add categories or tags
- Search through tasks

## Contact

Your Name
- GitHub: github.com/Abdulrahmankhan05
- Email: abdulkasim901@gmail.com

## Helpful Links

- React Documentation: https://react.dev
- React Hooks: https://react.dev/reference/react
- localStorage Guide: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

Built with React
