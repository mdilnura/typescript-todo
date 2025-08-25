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

    const checkboxBtn = document.createElement("button");
    checkboxBtn.classList.add("checkbox-btn");

    checkboxBtn.innerHTML = t.done
      ? `<img src="./images/icon-check.svg" alt="Checked" width="20" height="20">`
      : `<img src="./images/icon-uncheck.svg" alt="Unchecked" width="20" height="20">`;

    checkboxBtn.addEventListener("click", () => toggleTodo(t.id));

    const span = document.createElement("span");
    span.textContent = t.text;
    if (t.done) {
      span.style.textDecoration = "line-through";
      span.style.opacity = "0.6";
    }

    // Delete tugmasi
    const del = document.createElement("button");
    del.classList.add("delete-btn");
    del.innerHTML = `<img src="images/icon-cross.svg" alt="O'chirish" width="18" height="18">`;
    del.addEventListener("click", () => deleteTodo(t.id));

    // Elementlarni qo'shamiz
    li.appendChild(checkboxBtn);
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
