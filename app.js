// ==========================================
// 1. STATE & CONSTANTS
// ==========================================
// State is our "Single Source of Truth". The DOM reflects this array.
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

// DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const filterBtns = document.querySelectorAll('.filter-btn');

// ==========================================
// 2. STATE MANAGEMENT HELPERS
// ==========================================
function saveAndRender() {
  localStorage.setItem('todos', JSON.stringify(todos));
  render();
}

// ==========================================
// 3. CRUD OPERATIONS
// ==========================================
// CREATE
function addTodo(text) {
  const newTodo = {
    id: Date.now(), // Unique ID using timestamp
    text: text.trim(),
    completed: false
  };
  todos.push(newTodo);
  saveAndRender();
}

// UPDATE (Toggle status)
function toggleTodo(id) {
  todos = todos.map(todo => {
    if (todo.id === id) {
      return { ...todo, completed: !todo.completed };
    }
    return todo;
  });
  saveAndRender();
}

// DELETE
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveAndRender();
}

// ==========================================
// 4. RENDER FUNCTION (UI Updates)
// ==========================================
function render() {
  // Clear existing items
  todoList.innerHTML = '';

  // Filter tasks based on selected filter state
  const filteredTodos = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true; // 'all'
  });

  // Dynamic DOM Creation
  filteredTodos.forEach(todo => {
    const li = document.createElement('li');
    li.dataset.id = todo.id;
    if (todo.completed) li.classList.add('completed');

    li.innerHTML = `
      <input type="checkbox" class="toggle-checkbox" ${todo.completed ? 'checked' : ''}>
      <span>${escapeHTML(todo.text)}</span>
      <button class="delete-btn">Delete</button>
    `;

    todoList.appendChild(li);
  });
}

// Security Helper: Sanitizes text input to prevent XSS attacks
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// ==========================================
// 5. EVENT LISTENERS (Delegation)
// ==========================================

// Form Submit -> Create
todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (text) {
    addTodo(text);
    todoInput.value = '';
  }
});

// Event Delegation on List Parent -> Toggle & Delete
todoList.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  const id = Number(li.dataset.id);

  if (e.target.classList.contains('delete-btn')) {
    deleteTodo(id);
  } else if (e.target.classList.contains('toggle-checkbox')) {
    toggleTodo(id);
  }
});

// Filter Buttons Handler
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

// Initial Render on Page Load
render();