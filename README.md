# TaskFlow — Interactive To-Do List

A clean, responsive To-Do List web application built with **vanilla HTML, CSS, and JavaScript** featuring `localStorage` persistence, task filtering, and accessible keyboard/mobile support.

---

## ✨ Features

- **Add Tasks:** Add tasks using the **Add** button or by pressing `Enter`. Empty or whitespace-only inputs are automatically rejected.
- **Complete & Delete:** Toggle tasks between *Done* and *Undo* (with `line-through` styling) or delete them individually using **event delegation**.
- **Filters:** Switch between **All**, **Active**, and **Done** views.
- **Clear Completed:** Remove all completed tasks in one click.
- **Live Counter:** Displays remaining tasks (`X tasks left`) and celebrates with `All done 🎉` when every task is completed.
- **Empty State:** Friendly message when no tasks exist or match the current filter.
- **Persistent Storage:** Tasks survive page reloads via `localStorage`.
- **Safe & Accessible:** Uses `textContent` (no `innerHTML`) to prevent XSS, visible keyboard focus (`:focus-visible`), `rem`-based responsive layout, and `44px+` tap-friendly buttons.

---

## 🛠️ Tech Stack

- **HTML5** (Semantic markup, `defer` script loading, mobile viewport)
- **CSS3** (Flexbox, `rem` units, `@keyframes` fade-in, responsive media queries)
- **JavaScript (ES6+)** (State array, `render()` loop, event delegation, `localStorage` + `try/catch`)

---

## 📁 Project Structure

```text
taskflow-todo-app/
├── index.html   # App markup (form, filters, task list, counter)
├── style.css    # Responsive styling and animations
├── app.js       # State management, DOM rendering, and localStorage
└── README.md    # Project documentation
```

---

## 🚀 How to Run

1. Clone this repository:
   ```bash
   git clone https://github.com/atuls10/taskflow-todo-app.git
   ```
2. Open the folder in **VS Code** and launch `index.html` with **Live Server** (or open `index.html` directly in your browser).

---

## 💾 How Data Persistence Works (`save` & `load`)

All tasks are stored in a single `tasks` array, where each task is an object (`{ id, text, done }`). Because `localStorage` only stores strings, `save()` converts the array into a JSON string using `JSON.stringify(tasks)` on every change. On startup, `load()` reads the stored string and parses it back into an array using `JSON.parse()`. Both operations are wrapped in `try/catch` blocks so corrupted storage data never breaks the app.
