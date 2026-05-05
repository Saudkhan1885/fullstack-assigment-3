# Todo App Assignment

This repository contains two implementations of a Todo List App as required by the assignment parts A and B.

## Directory Structure

```text
assignment-3-todo/
│
├── vanilla-app/           # Part A: Vanilla JavaScript Implementation
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── react-app/             # Part B: React Implementation
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   ├── ...
│   └── package.json
│
└── README.md
```

## How to Run

### Part A: Vanilla JavaScript Todo App
This version uses only HTML, CSS, and standard Vanilla JS. It requires no build tools.

**Steps:**
1. Navigate to the `vanilla-app` directory.
2. Open `index.html` directly in any valid modern web browser (e.g., Chrome, Firefox, Safari).
   - *Tip:* You can also use VS Code's "Live Server" extension if you want hot-reloading.

**Features Included:**
- Add, View, and Delete tasks. 
- Mark tasks as Complete (clicking on the text).
- Double-click on an incomplete task to edit its text.
- Counters map total vs completed tasks.
- "Clear All" button with a `confirm()` dialog.
- Saves all state to `localStorage`.

---

### Part B: React Todo App
This version is built using functional React logic and states. Since Create React App/webpack relies on modules, you need Node.js installed to install packages and start the dev server.

**Steps:**
1. Make sure you have [Node.js](https://nodejs.org/) installed.
2. Open your terminal and change into the react app project directory:
   ```bash
   cd assignment-3-todo/react-app
   ```
3. Install the dependencies using npm:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm start
   ```
5. Your browser should automatically open `http://localhost:3000` with the React Todo App running.

**Features Included:**
- Built using functional components (`TodoForm`, `TodoList`, `TodoItem`, `TodoCounter`).
- Maintains state using `useState`.
- Hook `useEffect` strictly manages updates and syncs with `localStorage`.
- Component props securely pass logic between states.
- Reuses clean, responsive design using `App.css`.