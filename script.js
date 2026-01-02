const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function updateGreeting() {
    const greetingElement = document.getElementById('greeting');
    const hour = new Date().getHours();
    let message = "";

    if (hour >= 5 && hour < 12) {
        message = "✨ Bom dia, Sunshine! ✨";
    } else if (hour >= 12 && hour < 18) {
        message = "🌸 Tenha uma tarde doce 🌸";
    } else {
        message = "🌙 Descanse bem 🌙";
    }

    greetingElement.innerText = message;
}

function addTask() {
    const taskText = taskInput.value;

    if (taskText === '') {
        return;
    }

    const li = document.createElement('li');
    li.classList.add('task-item');

    li.innerHTML = `
        <input type="checkbox" class="task-check">
        <label>${taskText}</label>
        <button class="delete-btn">×</button>
    `;

    taskList.appendChild(li);
    taskInput.value = '';

    const checkbox = li.querySelector('.task-check');
    checkbox.addEventListener('change', function() {
        if (this.checked) {
            li.style.textDecoration = 'line-through';
            li.style.opacity = '0.5';
        } else {
            li.style.textDecoration = 'none';
            li.style.opacity = '1';
        }
    });

    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

document.querySelectorAll('.water-cups span').forEach(cup => {
    cup.addEventListener('click', function() {
        this.style.opacity = this.style.opacity === '0.3' ? '1' : '0.3';
    });
});

updateGreeting();