type Todo = {
  id: number;
  text: string;
  done: boolean;
};

const input = document.getElementById("todo-input") as HTMLInputElement;
const addBtn = document.getElementById("add-btn") as HTMLButtonElement;
const list = document.getElementById("todo-list") as HTMLUListElement;

let todos: Todo[] = [];
let nextId = 1;

function render() {
  list.innerHTML = "";

  todos.forEach((t) => {
    const li = document.createElement("li");
    li.classList.add("todo-item");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = t.done;
    checkbox.addEventListener("change", () => toggleTodo(t.id));

    const span = document.createElement("span");
    span.textContent = t.text + (t.done ? " (bajarildi)" : "");

    const del = document.createElement("button");
    del.innerHTML = `<img src="./images/icon-cross.svg" alt="O'chirish" width="18" height="18">`;

    del.addEventListener("click", () => deleteTodo(t.id));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(del);

    list.appendChild(li);
  });
}

function addTodo(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return;
  const newTodo: Todo = { id: nextId++, text: trimmed, done: false };
  todos = [...todos, newTodo];
  input.value = "";
  render();
}

function toggleTodo(id: number) {
  todos = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  render();
}

function deleteTodo(id: number) {
  todos = todos.filter((t) => t.id !== id);
  render();
}

addBtn.addEventListener("click", () => addTodo(input.value));
input.addEventListener("keydown", (e: KeyboardEvent) => {
  if (e.key === "Enter") addTodo(input.value);
});

render();
