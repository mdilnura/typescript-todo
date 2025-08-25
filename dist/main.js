"use strict";
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");
let todos = [];
let nextId = 1;
function render() {
    list.innerHTML = "";
    todos.forEach((t) => {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = t.done;
        checkbox.addEventListener("change", () => toggleTodo(t.id));
        const span = document.createElement("span");
        span.textContent = t.text + (t.done ? " (bajarildi)" : "");
        const del = document.createElement("button");
        del.textContent = "O‘chirish";
        del.addEventListener("click", () => deleteTodo(t.id));
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(del);
        list.appendChild(li);
    });
}
function addTodo(text) {
    const trimmed = text.trim();
    if (!trimmed)
        return;
    const newTodo = { id: nextId++, text: trimmed, done: false };
    todos = [...todos, newTodo];
    input.value = "";
    render();
}
function toggleTodo(id) {
    todos = todos.map((t) => (t.id === id ? Object.assign(Object.assign({}, t), { done: !t.done }) : t));
    render();
}
function deleteTodo(id) {
    todos = todos.filter((t) => t.id !== id);
    render();
}
addBtn.addEventListener("click", () => addTodo(input.value));
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter")
        addTodo(input.value);
});
// Dastlabki render
render();
