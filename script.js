let todos = [
    {"id":"1", "text":"Task I", "hours":1, "completed":false},
    {"id":"2", "text":"Task K", "hours":2.5, "completed":true},
    {"id":"3", "text":"Task S", "hours":6, "completed":false}
];

const list = document.getElementById("todo-list");
const difficulty = getDifficulty(hours);
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const hoursInput = document.getElementById("hours-input");


const clearCompletedBtn = document.getElementById("clear-completed");

function getDifficulty(hours) {
    if (hours > 5 ) return "Hard";
    if (hours > 2) return "Medium";
    return "Easy";
}

function createToDoElement(todo) {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " completed" : "");
    li.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type  = "checkbox";
    checkbox.checked = todo.completed;

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = todo.text;

    const hours = typeof todo.hours === "number" ? todo.hours : 0;
    const difficulty = getDifficulty(hours);
    const label = document.createElement("span");
    label.classList.add("difficulty")
    label.classList.add(`difficulty-${difficulty.toLocaleLowerCase()}`);
    label.textContent = `${difficulty} . ${hours}h`;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete-btn";
    del.textContent = "x";

    li.append(checkbox, text, label, del);
    return li;

}

function render() {
    const items = todos;
    list.replaceChildren(...items.map(createToDoElement));

	const remaining = todos.filter((t) => !t.completed).length;
    constEl
    
    const hasCompleted = todos.some((t) => t.completed);
	clearCompletedBtn.hidden = !hasCompleted;
}

render();

function addTodo(text, hours) {
	todos.push({
	id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
	text,
	hours,
	completed: false,
	});
        render();
	}

function parseHours(value) {
	const parsed = parseFloat(value);
	return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
	}

form.addEventListener("submit", (e) => {
	  e.preventDefault();
	  const text = input.value.trim();
	  const hours = parseHours(hoursInput.value);
	  if (!text) return;
	  addTodo(text, hours);
	  input.value = "";
	  hoursInput.value = "0";
	  input.focus();
	});

function totalHoursLeft() {
	  let total = 0;
	  for (const todo of todos) {
		if (!todo.completed && typeof todo.hours === "number") {
		  total += todo.hours;
		}
	  }
	  return total;
	}

const countEl = document.getElementById("todo-count");

function deleteTodo(id) {
	  todos = todos.filter((t) => t.id !== id);
	  render();
	}

    list.addEventListener("click", (e) => {
	  if (e.target.matches(".delete-btn")) {
		deleteTodo(e.target.closest(".todo-item").dataset.id);
	  }
	});

    function toggleTodo(id) {
	  const todo = todos.find((t) => t.id === id);
	  if (todo) todo.completed = !todo.completed;
	  render();
	}

list.addEventListener("change", (e) => {
	  if (e.target.matches('input[type="checkbox"]')) {
		toggleTodo(e.target.closest(".todo-item").dataset.id);
	  }
	});

toggleAllBtn.addEventListener("click", toggleAll);