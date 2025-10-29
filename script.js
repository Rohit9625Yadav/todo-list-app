  class TodoApp {
            constructor() {
                this.tasks = [];
                this.taskIdCounter = 1;
                this.currentFilter = 'all';
                this.editingTaskId = null;
                  this.loadFromStorage();
                this.initElements();
                this.bindEvents();
                this.updateDisplay();
                  this.searchFilter = '';
            }

            initElements() {
                this.taskInput = document.getElementById('taskInput');
                this.addBtn = document.getElementById('addBtn');
                this.errorMessage = document.getElementById('errorMessage');
                this.successMessage = document.getElementById('successMessage');
                this.todoList = document.getElementById('todoList');
                this.emptyState = document.getElementById('emptyState');
                this.taskCount = document.getElementById('taskCount');
                this.clearCompletedBtn = document.getElementById('clearCompletedBtn');
                this.filterBtns = document.querySelectorAll('.filter-btn');
            }

            bindEvents() {


this.taskInput.addEventListener('input', (e) => {
    this.hideError();
    this.searchFilter = e.target.value.trim().toLowerCase();
    this.renderTasks();
});

                
                this.addBtn.addEventListener('click', () => this.addTask());
                this.taskInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') this.addTask();
                });
                this.taskInput.addEventListener('input', () => this.hideError());
                this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
                
                this.filterBtns.forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        this.setFilter(e.target.dataset.filter);
                    });
                });
            }

            showError() {
                this.taskInput.classList.add('error');
                this.errorMessage.classList.add('show');
                this.successMessage.classList.remove('show');
                this.taskInput.focus();
                
                setTimeout(() => this.hideError(), 3000);
            }

            hideError() {
                this.taskInput.classList.remove('error');
                this.errorMessage.classList.remove('show');
            }

            showSuccess(message = '✅ Task added successfully!') {
                this.successMessage.textContent = message;
                this.successMessage.classList.add('show');
                this.errorMessage.classList.remove('show');
                this.taskInput.classList.remove('error');
                
                setTimeout(() => {
                    this.successMessage.classList.remove('show');
                }, 2000);
            }

            addTask() {
                const taskText = this.taskInput.value.trim();
                
                if (!taskText) {
                    this.showError();
                    return;
                }

                const newTask = {
                    id: this.taskIdCounter++,
                    text: taskText,
                    completed: false,
                    createdAt: new Date()
                };

                this.tasks.push(newTask);
                this.taskInput.value = '';
                this.showSuccess();
                this.updateDisplay();
                this.saveToStorage();
            }

            toggleTask(taskId) {
                const task = this.tasks.find(t => t.id === taskId);
                if (task) {
                    task.completed = !task.completed;
                    this.updateDisplay();
                    this.saveToStorage();
                    this.showSuccess(task.completed ? '✅ Task completed!' : '🔄 Task reactivated!');
                }
            }

            deleteTask(taskId) {
                this.tasks = this.tasks.filter(t => t.id !== taskId);
                this.updateDisplay();
                this.saveToStorage();
                this.showSuccess('🗑️ Task deleted!');
            }




// editTask को ye code se replace karo:
editTask(taskId) {
    this.editingTaskId = taskId;
    this.renderTasks();
    // Focus on the edit input after render
    setTimeout(() => {
        const editInput = document.getElementById(`edit-input-${taskId}`);
        if (editInput) {
            editInput.focus();
            editInput.select();
        }
    }, 50);
}







            // editTask(taskId) {
            //     this.editingTaskId = taskId;
            //     this.renderTasks();

            // }






// saveEdit को ye code se replace karo:
saveEdit(taskId, newText) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task && newText.trim()) {
        task.text = newText.trim();
        this.editingTaskId = null;
        this.updateDisplay();
        this.saveToStorage();
        this.showSuccess('✏️ Task updated!');
    } else if (!newText.trim()) {
        this.editingTaskId = null;
        this.renderTasks();
        this.showError();
    }
}

            // saveEdit(taskId, newText) {
            //     const task = this.tasks.find(t => t.id === taskId);
            //     if (task && newText.trim()) {
            //         task.text = newText.trim();
            //         this.editingTaskId = null;
            //         this.updateDisplay();
            //         this.saveToStorage();
            //         this.showSuccess('✏️ Task updated!');
            //     } else if (!newText.trim()) {
            //         this.showError();
            //     }
            // }

            cancelEdit() {
                this.editingTaskId = null;
                this.renderTasks();
            }

            clearCompleted() {
                const completedCount = this.tasks.filter(t => t.completed).length;
                if (completedCount === 0) {
                    this.showSuccess('ℹ️ No completed tasks to clear!');
                    return;
                }
                
                this.tasks = this.tasks.filter(t => !t.completed);
                this.updateDisplay();
                this.saveToStorage();
                this.showSuccess(`🗑️ Cleared ${completedCount} completed task${completedCount > 1 ? 's' : ''}!`);
            }

            setFilter(filter) {
                this.currentFilter = filter;
                this.filterBtns.forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.filter === filter);
                });
                this.renderTasks();
                this.saveToStorage();
            }


getFilteredTasks() {
    let filteredTasks;
    
    // Apply status filter
    switch (this.currentFilter) {
        case 'active':
            filteredTasks = this.tasks.filter(t => !t.completed);
            break;
        case 'completed':
            filteredTasks = this.tasks.filter(t => t.completed);
            break;
        default:
            filteredTasks = this.tasks;
    }

    // Apply search filter
    if (this.searchFilter) {
        filteredTasks = filteredTasks.filter(task => 
            task.text.toLowerCase().includes(this.searchFilter)
        );
    }

    return filteredTasks;
}




            // getFilteredTasks() {
            //     switch (this.currentFilter) {
            //         case 'active':
            //             return this.tasks.filter(t => !t.completed);
            //         case 'completed':
            //             return this.tasks.filter(t => t.completed);
            //         default:
            //             return this.tasks;
            //     }
            // }




loadFromStorage() {
    try {
        const savedTasks = localStorage.getItem('todoApp_tasks');
        const savedCounter = localStorage.getItem('todoApp_taskIdCounter');
        const savedFilter = localStorage.getItem('todoApp_currentFilter');

        if (savedTasks) {
            this.tasks = JSON.parse(savedTasks);
            this.tasks.forEach(task => {
                if (task.createdAt) {
                    task.createdAt = new Date(task.createdAt);
                }
            });
        }

        if (savedCounter) {
            this.taskIdCounter = parseInt(savedCounter);
        }

        if (savedFilter) {
            this.currentFilter = savedFilter;
        }
    } catch (error) {
        console.error('Error loading data from localStorage:', error);
        this.tasks = [];
        this.taskIdCounter = 1;
        this.currentFilter = 'all';
    }
}

saveToStorage() {
    try {
        localStorage.setItem('todoApp_tasks', JSON.stringify(this.tasks));
        localStorage.setItem('todoApp_taskIdCounter', this.taskIdCounter.toString());
        localStorage.setItem('todoApp_currentFilter', this.currentFilter);
    } catch (error) {
        console.error('Error saving data to localStorage:', error);
    }
}








            renderTasks() {
                const filteredTasks = this.getFilteredTasks();
                
                if (filteredTasks.length === 0) {
                    this.todoList.innerHTML = `
                        <div class="empty-state">
                            <div style="font-size: 4rem; margin-bottom: 20px;">
                                ${this.currentFilter === 'completed' ? '🎉' : 
                                  this.currentFilter === 'active' ? '📝' : '📋'}
                            </div>
                            <h3>${this.getEmptyStateTitle()}</h3>
                            <p>${this.getEmptyStateMessage()}</p>
                        </div>
                    `;
                    return;
                }

                this.todoList.innerHTML = filteredTasks.map(task => this.createTaskHTML(task)).join('');
            }



// Old createTaskHTML को completely replace karo:
createTaskHTML(task) {
    const isEditing = this.editingTaskId === task.id;
    
    if (isEditing) {
        return `
            <div class="task-item ${task.completed ? 'completed' : ''}">
                <div class="task-checkbox ${task.completed ? 'checked' : ''}" 
                     onclick="todoApp.toggleTask(${task.id})"></div>
                
                <input type="text" class="task-edit-input active" 
                       value="${this.escapeHtml(task.text)}" 
                       id="edit-input-${task.id}"
                       onkeypress="if(event.key==='Enter') todoApp.saveEdit(${task.id}, this.value)"
                       onkeydown="if(event.key==='Escape') todoApp.cancelEdit()">
                
                <div class="task-actions">
                    <button class="action-btn save-btn" onclick="todoApp.saveEdit(${task.id}, document.getElementById('edit-input-${task.id}').value)">Save</button>
                    <button class="action-btn cancel-btn" onclick="todoApp.cancelEdit()">Cancel</button>
                    <button class="action-btn delete-btn" onclick="todoApp.deleteTask(${task.id})">Delete</button>
                </div>
            </div>
        `;
    } else {
        return `
            <div class="task-item ${task.completed ? 'completed' : ''}">
                <div class="task-checkbox ${task.completed ? 'checked' : ''}" 
                     onclick="todoApp.toggleTask(${task.id})"></div>
                
                <div class="task-text ${task.completed ? 'completed' : ''}" 
                     onclick="todoApp.editTask(${task.id})">${this.escapeHtml(task.text)}</div>
                
                <div class="task-actions">
                    <button class="action-btn edit-btn" onclick="todoApp.editTask(${task.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="todoApp.deleteTask(${task.id})">Delete</button>
                </div>
            </div>
        `;
    }
}




            // createTaskHTML(task) {
            //     const isEditing = this.editingTaskId === task.id;
                
            //     return `
            //         <div class="task-item ${task.completed ? 'completed' : ''}">
            //             <div class="task-checkbox ${task.completed ? 'checked' : ''}" 
            //                  onclick="todoApp.toggleTask(${task.id})"></div>
                        
            //             <div class="task-text ${task.completed ? 'completed' : ''} ${isEditing ? 'editing' : ''}" 
            //                  onclick="todoApp.editTask(${task.id})">${this.escapeHtml(task.text)}</div>
                        
            //             <input type="text" class="task-edit-input ${isEditing ? 'active' : ''}" 
            //                    value="${this.escapeHtml(task.text)}" 
            //                    onkeypress="if(event.key==='Enter') todoApp.saveEdit(${task.id}, this.value)"
            //                    onblur="todoApp.cancelEdit()" 
            //                    ${isEditing ? 'autofocus' : ''}>
                        
            //             <div class="task-actions">
            //                 ${isEditing ? `
            //                     <button class="action-btn save-btn" onclick="todoApp.saveEdit(${task.id}, this.parentElement.parentElement.querySelector('.task-edit-input').value)">Save</button>
            //                     <button class="action-btn cancel-btn" onclick="todoApp.cancelEdit()">Cancel</button>
            //                 ` : `
            //                     <button class="action-btn edit-btn" onclick="todoApp.editTask(${task.id})">Edit</button>
            //                 `}
            //                 <button class="action-btn delete-btn" onclick="todoApp.deleteTask(${task.id})">Delete</button>
            //             </div>
            //         </div>
            //     `;
            // }

            escapeHtml(text) {
                const div = document.createElement('div');
                div.textContent = text;
                return div.innerHTML;
            }

            getEmptyStateTitle() {
                switch (this.currentFilter) {
                    case 'active':
                        return this.tasks.length === 0 ? 'No tasks yet!' : 'All tasks completed!';
                    case 'completed':
                        return 'No completed tasks';
                    default:
                        return 'No tasks yet!';
                }
            }

            getEmptyStateMessage() {
                switch (this.currentFilter) {
                    case 'active':
                        return this.tasks.length === 0 ? 'Add a task above to get started' : 'Great job finishing everything!';
                    case 'completed':
                        return 'Complete some tasks to see them here';
                    default:
                        return 'Add a task above to get started';
                }
            }

            updateTaskCount() {
                const activeCount = this.tasks.filter(t => !t.completed).length;
                this.taskCount.textContent = activeCount;
            }

            updateDisplay() {
                this.renderTasks();
                this.updateTaskCount();
            }
        }

        // Initialize the app
        const todoApp = new TodoApp();