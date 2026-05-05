// Select DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const totalCountSpan = document.getElementById('total-count');
const completedCountSpan = document.getElementById('completed-count');
const clearAllBtn = document.getElementById('clear-all-btn');

// State
let todos = [];

// Initialize App
function init() {
    console.log("App initializing...");
    loadTodos();
    renderTodos();
    updateCounter();
}

// Event Listeners
todoForm.addEventListener('submit', addTodo);
clearAllBtn.addEventListener('click', clearAllTodos);

// Load from Local Storage
function loadTodos() {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
        todos = JSON.parse(storedTodos);
    }
}

// Save to Local Storage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Update Counters
function updateCounter() {
    totalCountSpan.textContent = todos.length;
    const completedTasks = todos.filter(t => t.completed).length;
    completedCountSpan.textContent = completedTasks;
}

// Add New Todo
function addTodo(e) {
    e.preventDefault();
    const text = todoInput.value.trim();
    
    if (text !== '') {
        const newTodo = {
            id: Date.now().toString(),
            text: text,
            completed: false
        };
        
        todos.push(newTodo);
        console.log("Task added:", newTodo.text);
        
        saveTodos();
        renderTodos();
        updateCounter();
        todoInput.value = '';
    }
}

// Toggle Complete
function toggleComplete(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });
    
    saveTodos();
    renderTodos();
    updateCounter();
}

// Delete Todo
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    console.log("Task deleted. ID:", id);
    
    saveTodos();
    renderTodos();
    updateCounter();
}

// Clear All Todos
function clearAllTodos() {
    if (todos.length === 0) return;
    
    const isConfirmed = confirm("Are you sure you want to delete ALL tasks?");
    if (isConfirmed) {
        todos = [];
        localStorage.removeItem('todos'); // Specifically using removeItem
        renderTodos();
        updateCounter();
    }
}

// Edit Todo Text
function editTodoText(id, currentText, liElement) {
    // Replace text span with input field
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentText;
    input.classList.add('edit-input');
    
    // Find text span and replace it
    const textSpanDom = liElement.querySelector('.task-text');
    liElement.insertBefore(input, textSpanDom);
    textSpanDom.style.display = 'none';
    
    input.focus();

    function saveEdit() {
        const newText = input.value.trim();
        if (newText !== '') {
            todos = todos.map(todo => {
                if (todo.id === id) {
                    return { ...todo, text: newText };
                }
                return todo;
            });
            saveTodos();
        }
        renderTodos();
    }

    // Save on Enter or Blur
    input.addEventListener('blur', saveEdit);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveEdit();
        }
    });
}

// Render Todos to DOM
function renderTodos() {
    // Clear list
    todoList.innerHTML = '';
    
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.classList.add('todo-item');
        if (todo.completed) {
            li.classList.add('completed');
        }
        
        // Text Span
        const textSpan = document.createElement('span');
        textSpan.classList.add('task-text');
        textSpan.textContent = todo.text;
        
        // Click to toggle completion
        textSpan.addEventListener('click', () => toggleComplete(todo.id));
        
        // Double click to edit
        textSpan.addEventListener('dblclick', () => {
            if (!todo.completed) {
                editTodoText(todo.id, todo.text, li);
            }
        });

        // Delete Button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
        
        li.appendChild(textSpan);
        li.appendChild(deleteBtn);
        
        todoList.appendChild(li);
    });
}

// Start App
init();