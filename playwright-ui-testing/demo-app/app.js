// Behaviour for the local Playwright practice page.

const USERS = [
  { name: "Anna Tran", role: "admin", age: 34 },
  { name: "Binh Le", role: "tester", age: 27 },
  { name: "Chi Nguyen", role: "developer", age: 30 },
  { name: "Dung Pham", role: "tester", age: 25 },
  { name: "Em Vo", role: "developer", age: 41 },
];

// ---- Login form ----
const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  loginMessage.className = "message";

  if (!email || !password) {
    showLoginMessage("Email and password are required.", "error");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showLoginMessage("Please enter a valid email address.", "error");
  } else if (password.length < 6) {
    showLoginMessage("Password must be at least 6 characters.", "error");
  } else {
    showLoginMessage(`Welcome, ${email}!`, "success");
  }
});

function showLoginMessage(text, type) {
  loginMessage.textContent = text;
  loginMessage.classList.add(type);
}

// ---- To-do list ----
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoCount = document.getElementById("todo-count");

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  addTodo(text);
  todoInput.value = "";
  todoInput.focus();
});

function addTodo(text) {
  const item = document.createElement("li");
  item.setAttribute("data-testid", "todo-item");

  const label = document.createElement("label");
  label.className = "checkbox";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.setAttribute("aria-label", `Mark "${text}" as done`);
  checkbox.addEventListener("change", () => {
    item.classList.toggle("done", checkbox.checked);
    updateTodoCount();
  });
  const span = document.createElement("span");
  span.textContent = text;
  label.append(checkbox, span);

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Delete";
  removeButton.setAttribute("aria-label", `Delete "${text}"`);
  removeButton.addEventListener("click", () => {
    item.remove();
    updateTodoCount();
  });

  item.append(label, removeButton);
  todoList.appendChild(item);
  updateTodoCount();
}

function updateTodoCount() {
  const left = todoList.querySelectorAll("li:not(.done)").length;
  todoCount.textContent = String(left);
}

// ---- Users table ----
const userFilter = document.getElementById("user-filter");
const userRows = document.getElementById("user-rows");

function renderUsers(role) {
  userRows.innerHTML = "";
  USERS.filter((user) => role === "all" || user.role === role).forEach((user) => {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${user.name}</td><td>${user.role}</td><td>${user.age}</td>`;
    userRows.appendChild(row);
  });
}

userFilter.addEventListener("change", () => renderUsers(userFilter.value));
renderUsers("all");
