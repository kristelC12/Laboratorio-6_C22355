import { taskEmitter } from "./taskEmmiter.js";
import * as storage from "./storage.js";

function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task-item";
  li.dataset.taskId = task.id;
  if (task.completed) li.classList.add("completed");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox"; 
  checkbox.checked = task.completed;

  const text = document.createElement("p");
  text.className = "task-text";
  text.textContent = task.text;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-btn";
  deleteButton.textContent = "Eliminar";

  li.append(checkbox, text, deleteButton);
  return li;
}

function renderTasks(tasks) {
  const taskList = document.getElementById("task-list");
  taskList.innerHTML = "";
  tasks.forEach((task) => taskList.appendChild(createTaskElement(task)));
}

function updatePendingCounter(tasks) {
  const pendingCount = document.getElementById("pending-count");
  const pending = tasks.filter((task) => !task.completed);
  pendingCount.textContent = pending.length;
}

function clearErrorMessage() {
  const errorMessage = document.getElementById("error-message");
  errorMessage.textContent = "";
}

function showErrorMessage(message) {
  const errorMessage = document.getElementById("error-message");
  errorMessage.textContent = message;
}

function clearInput() {
  const input = document.getElementById("task-input");
  input.value = "";
  input.focus();
}

// Event delegation: un solo listener en la lista
function handleListClick(event) {
  const target = event.target;
  const taskItem = target.closest(".task-item");
  if (!taskItem) return;
  const taskId = Number(taskItem.dataset.taskId);

  if (target.classList.contains("task-checkbox")) {
    storage.toggleTask(taskId);
    return;
  }

  if (target.classList.contains("delete-btn")) {
    storage.deleteTask(taskId);
    return;
  }
}

function handleFormSubmit(event) {
  event.preventDefault();
  const input = document.getElementById("task-input");
  const text = input.value.trim();
  if (!text) {
    showErrorMessage("La tarea no puede estar vacia ni con solo espacios en blanco.");
    return;
  }
  clearErrorMessage();
  storage.addTask(text);
  clearInput();
}

function handleInput() {
  clearErrorMessage();
}

export function mountUI() {
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const taskList = document.getElementById("task-list");

  form.addEventListener("submit", handleFormSubmit);
  input.addEventListener("input", handleInput);
  taskList.addEventListener("click", handleListClick);

  // Suscribirse a cambios de tareas
  taskEmitter.on("tasksUpdated", (tasks) => {
    renderTasks(tasks);
    updatePendingCounter(tasks);
  });
}

// exportar utilidades para que otros módulos las puedan usar si es necesario
export { renderTasks, updatePendingCounter, clearErrorMessage, showErrorMessage, clearInput };
