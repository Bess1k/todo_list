import { Todo } from './classes/todo_class.js';

/**
/* Point d'entrée
/* Initialise l'application
 */
document.addEventListener("DOMContentLoaded", () => {

	new Todo("task-input", "add-btn", "clear-btn", "task-list");

});
