const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.onchange = () => {
    taskSpan.classList.toggle('done', checkbox.checked);
  };

  const taskSpan = document.createElement('span');
  taskSpan.className = 'task-text';
  taskSpan.textContent = taskText;

  const upBtn = document.createElement('button');
  upBtn.textContent = "Up";
  upBtn.className = "up-btn";
  upBtn.onclick = () => {
    if (li.previousElementSibling) {
      taskList.insertBefore(li, li.previousElementSibling);
    }
  };
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = () => li.remove();

  li.appendChild(checkbox);
  li.appendChild(taskSpan);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
  taskInput.value = "";
}

function clearAll() {
  taskList.innerHTML = "";
}