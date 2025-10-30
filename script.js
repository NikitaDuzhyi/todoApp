const list = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');
let todos = JSON.parse(localStorage.getItem('todos')) || [];

function render() {
  list.innerHTML = todos.map(todo => `
    <li class="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <input type="checkbox" class="form-check-input me-2" id="${todo.id}" 
          ${todo.checked ? 'checked' : ''} onChange="checkTodo(${todo.id})">
        <label for="${todo.id}">
          <span class="${todo.checked ? 'text-success text-decoration-line-through' : ''}">${todo.text}</span>
        </label>
      </div>
      <button class="btn btn-danger btn-sm" onClick="deleteTodo(${todo.id})">delete</button>
    </li>
  `).join('');
  itemCountSpan.textContent = todos.length;
  uncheckedCountSpan.textContent = todos.filter(t => !t.checked).length;
  localStorage.setItem('todos', JSON.stringify(todos));
}
function newTodo() {
  const text = prompt('Введіть нове завдання:');
  if (text?.trim()) {
    todos.push({ id: Date.now(), text: text.trim(), checked: false });
    render();
  }
}
function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  render();
}
function checkTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.checked = !todo.checked;
    render();
  }
}
render();