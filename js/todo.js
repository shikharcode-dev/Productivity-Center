export function initTodo() {
    let tasks = JSON.parse(localStorage.getItem('pro-dash-tasks')) || [];
    
    // This is just like your 'updateIndex' from your E-Commerce project!
    let editingId = null; 

    // Select DOM Elements
    const form = document.getElementById('add-form');
    const taskNameInput = document.getElementById('task-name');
    const taskInfoInput = document.getElementById('task-info');
    const isImportantCheckbox = document.getElementById('is-important');
    const taskList = document.getElementById('task-list');
    const submitBtn = form.querySelector('button[type="submit"]');
    const searchInput = document.getElementById('search-task');

    // --- RENDER FUNCTION (Now with Search Filtering) ---
    function renderTasks(searchTerm = '') {
        taskList.innerHTML = ''; 

        // Filter the array before drawing it if there is text in the search bar
        const filteredTasks = tasks.filter(task => 
            task.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
            task.desc.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (filteredTasks.length === 0) {
            taskList.innerHTML = '<p style="text-align:center; color: var(--text-sub); margin-top: 20px;">No tasks found.</p>';
            return;
        }

        filteredTasks.forEach((task) => {
            const borderStyle = task.isImportant ? 'border-left: 4px solid #ef4444;' : 'border-left: 4px solid transparent;';
            const textStyle = task.isCompleted ? 'text-decoration: line-through; opacity: 0.5;' : '';

            const li = document.createElement('li');
            li.style.cssText = `
                background: var(--input-bg);
                padding: 15px 20px;
                border-radius: 16px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 15px;
                border: 1px solid var(--glass-border);
                transition: 0.3s;
                ${borderStyle}
                ${textStyle}
            `;

            li.innerHTML = `
                <div style="flex: 1;">
                    <h4 style="font-size: 1.2rem; margin-bottom: 5px;">${task.title}</h4>
                    <p style="color: var(--text-sub); font-size: 0.95rem;">${task.desc}</p>
                </div>
                <div style="display: flex; gap: 10px;">
                    <button class="btn green-btn complete-btn" data-id="${task.id}" style="padding: 10px 15px;"><i class="fa-solid fa-check"></i></button>
                    <button class="btn yellow-btn edit-btn" data-id="${task.id}" style="padding: 10px 15px;"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn red-btn delete-btn" data-id="${task.id}" style="padding: 10px 15px;"><i class="fa-solid fa-trash"></i></button>
                </div>
            `;
            taskList.appendChild(li);
        });
    }

    function saveAndRender() {
        localStorage.setItem('pro-dash-tasks', JSON.stringify(tasks));
        // Pass the current search value so the list doesn't un-filter when you save
        renderTasks(searchInput.value); 
    }

    // --- FORM SUBMIT (Create & Update) ---
    form.addEventListener('submit', (e) => {
        e.preventDefault(); 

        if (editingId !== null) {
            // UPDATE EXISTING
            const targetTask = tasks.find(t => t.id === editingId);
            if (targetTask) {
                targetTask.title = taskNameInput.value;
                targetTask.desc = taskInfoInput.value;
                targetTask.isImportant = isImportantCheckbox.checked;
            }
            
            // Reset the form UI back to "Add Mode"
            editingId = null;
            submitBtn.textContent = 'Add Task';
            submitBtn.classList.remove('yellow-btn');
            submitBtn.classList.add('primary-btn');

        } else {
            // CREATE NEW
            const newTask = {
                id: Date.now(), 
                title: taskNameInput.value,
                desc: taskInfoInput.value,
                isImportant: isImportantCheckbox.checked,
                isCompleted: false
            };
            tasks.push(newTask); 
        }

        saveAndRender();     
        form.reset(); 
    });

    // --- TASK ACTIONS (Delete, Complete, Edit) ---
    taskList.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return; 

        const taskId = Number(btn.getAttribute('data-id'));
        const task = tasks.find(t => t.id === taskId);

        if (btn.classList.contains('delete-btn')) {
            tasks = tasks.filter(t => t.id !== taskId);
            saveAndRender();
        }

        if (btn.classList.contains('complete-btn') && task) {
            task.isCompleted = !task.isCompleted;
            saveAndRender();
        }

        if (btn.classList.contains('edit-btn') && task) {
            // 1. Throw the task data back into the input fields
            taskNameInput.value = task.title;
            taskInfoInput.value = task.desc;
            isImportantCheckbox.checked = task.isImportant;

            // 2. Turn on "Editing Mode"
            editingId = task.id;
            submitBtn.textContent = 'Update Task';
            submitBtn.classList.remove('primary-btn');
            submitBtn.classList.add('yellow-btn');
        }
    });

    // --- SEARCH BAR LISTENER ---
    searchInput.addEventListener('input', (e) => {
        renderTasks(e.target.value);
    });

    // Boot up
    renderTasks();
}