 
        const board = document.getElementById('kanbanBoard');
        const columns = {};

        function createColumn(title, statusClass = 'status-todo') {
            const id = Date.now().toString();
            columns[id] = { title, tasks: [] };

            const col = document.createElement('div');
            col.className = 'kanban-column';
            col.dataset.columnId = id;
            col.innerHTML = `
                <div class="column-header">
                    <div class="column-title">${title}</div>
                    <div class="column-status ${statusClass}">${title}</div>
                </div>
                <div class="task-list" ondrop="drop(event)" ondragover="allowDrop(event)"></div>
                <button class="add-task" onclick="addTask('${id}')">+ Add Task</button>
            `;
            board.appendChild(col);
            return id;
        }

        function addColumn() {
            const title = prompt("Column name:", "New Column")?.trim();
            if (!title) return;
            createColumn(title);
        }

        function addTask(columnId) {
            const content = prompt("Task description:")?.trim();
            if (!content) return;

            const taskId = Date.now().toString();
            columns[columnId].tasks.push({ id: taskId, content });

            const task = document.createElement('div');
            task.className = 'kanban-task';
            task.draggable = true;
            task.dataset.taskId = taskId;
            task.innerHTML = `
                ${content}
                <button class="task-delete" onclick="deleteTask('${columnId}', '${taskId}')">×</button>
            `;
            task.addEventListener('dragstart', dragStart);
            task.addEventListener('dragend', dragEnd);

            const taskList = document.querySelector(`[data-column-id="${columnId}"] .task-list`);
            taskList.appendChild(task);
        }

        function deleteTask(columnId, taskId) {
            if (!confirm("Delete this task?")) return;
            document.querySelector(`[data-task-id="${taskId}"]`).remove();
            columns[columnId].tasks = columns[columnId].tasks.filter(t => t.id !== taskId);
        }

        function allowDrop(e) {
            e.preventDefault();
        }

        function dragStart(e) {
            e.target.classList.add('dragging');
            e.dataTransfer.setData('text/plain', e.target.dataset.taskId);
        }

        function dragEnd(e) {
            e.target.classList.remove('dragging');
        }

        function drop(e) {
            e.preventDefault();
            const taskId = e.dataTransfer.getData('text/plain');
            const task = document.querySelector(`[data-task-id="${taskId}"]`);

            const targetColumn = e.target.closest('.kanban-column');
            const targetId = targetColumn.dataset.columnId;

            let sourceId;
            for (const colId in columns) {
                const idx = columns[colId].tasks.findIndex(t => t.id === taskId);
                if (idx !== -1) {
                    sourceId = colId;
                    columns[colId].tasks.splice(idx, 1);
                    break;
                }
            }

            const content = task.innerText.trim().replace(/×$/, '').trim();
            columns[targetId].tasks.push({ id: taskId, content });

            const targetList = targetColumn.querySelector('.task-list');
            targetList.appendChild(task);
        }

        // Initialize with default columns
        createColumn('To Do', 'status-todo');
        createColumn('In Progress', 'status-progress');
        createColumn('Done', 'status-done');
    