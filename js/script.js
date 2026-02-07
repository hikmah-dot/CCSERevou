const form = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const todoList = document.getElementById("todoList");
const filterBtn = document.getElementById("filterBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");

let todos = [];
let filtered = false;

function renderTodos(list) {
  todoList.innerHTML = "";

  if (list.length === 0) {
    todoList.innerHTML = `<tr>
      <td colspan="3" class="empty">No task found</td>
    </tr>`;
    return;
  }

  list.forEach((todo, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td><button class="delete-btn" onclick="deleteTodo(${index})">Delete</button></td>
    `;
    todoList.appendChild(row);
  });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (todoInput.value === "" || dateInput.value === "") {
    alert("Please fill in both task and date!");
    return;
  }

  todos.push({
    task: todoInput.value,
    date: dateInput.value,
  });

  todoInput.value = "";
  dateInput.value = "";

  renderTodos(todos);
});

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos(todos);
}

deleteAllBtn.addEventListener("click", function () {
  todos = [];
  renderTodos(todos);
});

filterBtn.addEventListener("click", function () {
  if (!filtered) {
    const today = new Date().toISOString().split("T")[0];
    const filteredTodos = todos.filter(todo => todo.date >= today);
    renderTodos(filteredTodos);
  } else {
    renderTodos(todos);
  }
  filtered = !filtered;
});
