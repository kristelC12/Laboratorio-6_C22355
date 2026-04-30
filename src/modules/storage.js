// Módulo de almacenamiento de tareas (ahora emite eventos)
import { taskEmitter } from "./taskEmmiter.js";

const STORAGE_KEY = "tasks-list";

export function getTasks() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  // Emitir evento con la lista actualizada
  taskEmitter.emit("tasksUpdated", tasks);
}

export function addTask(taskText) {
  const tasks = getTasks();
  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };
  tasks.push(newTask);
  saveTasks(tasks);
  return newTask;
}

export function deleteTask(taskId) {
  const tasks = getTasks();
  const filtered = tasks.filter((task) => task.id !== taskId);
  saveTasks(filtered);
}

export function toggleTask(taskId) {
  const tasks = getTasks();
  const task = tasks.find((t) => t.id === taskId);
  if (task) {
    task.completed = !task.completed;
    saveTasks(tasks);
  }
}

export function init() {
  // Emitir el estado inicial al arrancar la app
  const tasks = getTasks();
  taskEmitter.emit("tasksUpdated", tasks);
}
