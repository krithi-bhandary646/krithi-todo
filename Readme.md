# 📝 Interactive To-Do Application

A modern, state-driven client-side task management application built to master vanilla JavaScript DOM manipulation, event delegation, and browser data persistence.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## ✨ Features

* **Full CRUD Functionality:** Create new tasks, read/render task lists, update task completion status, and delete tasks.
* **Data Persistence:** Automatically saves and syncs task state using `window.localStorage` so data survives browser reloads.
* **Advanced Task Filtering:** Filter view dynamically by **All**, **Active**, or **Completed** tasks.
* **Event Delegation:** High-performance DOM interaction using single centralized event listeners on container elements instead of attaching events to individual items.
* **XSS Sanitization:** Input handling prevents Cross-Site Scripting (XSS) attacks when rendering user text into the DOM.

---

## 🛠️ Built With

* **HTML5:** Semantic structure for optimal accessibility.
* **CSS3:** Custom styling featuring responsive layout and custom component states.
* **Vanilla JavaScript (ES6+):** Pure JS logic leveraging state-driven architecture and `localStorage` API.

---

## 🚀 Getting Started

### Prerequisites
No external dependencies, frameworks, or package managers are required to run this app. All you need is a modern web browser.

### Installation & Execution
1. Clone or download this project repository to your local machine.
2. Navigate to the project directory.
3. Double-click `index.html` to open and run the application directly in your web browser.

---

## 🧠 Technical Highlights

### State-Driven Architecture
Rather than directly manipulating individual HTML nodes on user action, the application maintains a central state array (`todos`). When a user interacts with the app:
1. The JavaScript state updates first.
2. The updated state is stringified and stored in `localStorage`.
3. The `render()` function reflects the new state onto the DOM.

```javascript
// State -> Persistence -> Render Flow
function saveAndRender() {
  localStorage.setItem('todos', JSON.stringify(todos));
  render();
}