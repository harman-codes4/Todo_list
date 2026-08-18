const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
let Todos = JSON.parse(localStorage.getItem('Todos')) || [];

addBtn.addEventListener('click', addTodo);

function addTodo() {
    const text = taskInput.value.trim();
    if (text === '') return;
    Todos.push({ text, completed: false });
    taskInput.value = '';
    save();
    render();
}

function render() {
    taskList.innerHTML = '';
    Todos.forEach((todo, index) => {
        const li = document.createElement('li');
        if (todo.completed) li.className = 'completed';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.completed;
        checkbox.addEventListener('click', () => toggleTodo(index));

        const span = document.createElement('span');
        span.textContent = todo.text;

        const editBtn = document.createElement('button');
        editBtn.innerText = 'Edit';
        editBtn.addEventListener('click', () => editTodo(index));

        const delBtn = document.createElement('button');
        delBtn.innerText = 'Delete';
        delBtn.addEventListener('click', () => deleteTodo(index));

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

function editTodo(index) {
    const newText = prompt('Edit task:', Todos[index].text);
    if (newText && newText.trim() !== '') {
        Todos[index].text = newText.trim();
        save();
        render();
    }
}

function deleteTodo(index) {
    Todos.splice(index, 1);
    save();
    render();
}

function toggleTodo(index) {
    Todos[index].completed = !Todos[index].completed;
    save();
    render();
}

function save() {
    localStorage.setItem('Todos', JSON.stringify(Todos));
}

render();
