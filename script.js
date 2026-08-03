let pendingTasks = JSON.parse(localStorage.getItem("pendingTasks")) || [];
let completedTasks = JSON.parse(localStorage.getItem("completedTasks")) || [];

function saveTasks() {
    localStorage.setItem("pendingTasks", JSON.stringify(pendingTasks));
    localStorage.setItem("completedTasks", JSON.stringify(completedTasks));
}

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Please enter a task.");
        return;
    }

    pendingTasks.push({
        text: input.value,
        time: new Date().toLocaleString()
    });

    input.value = "";
    saveTasks();
    displayTasks();
}

function displayTasks() {

    let pendingList = document.getElementById("pendingList");
    let completedList = document.getElementById("completedList");

    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    document.getElementById("pendingCount").innerText = pendingTasks.length;
    document.getElementById("completedCount").innerText = completedTasks.length;

    document.getElementById("pendingEmpty").style.display =
        pendingTasks.length ? "none" : "block";

    document.getElementById("completedEmpty").style.display =
        completedTasks.length ? "none" : "block";

    pendingTasks.forEach((task, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
            <div class="task-text">${task.text}</div>
            <div class="time">Added: ${task.time}</div>

            <div class="actions">
                <button class="complete" onclick="completeTask(${index})">Complete</button>

                <button class="edit" onclick="editTask(${index})">Edit</button>

                <button class="delete" onclick="deletePending(${index})">Delete</button>
            </div>
        `;

        pendingList.appendChild(li);

    });

    completedTasks.forEach((task, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
            <div class="task-text">${task.text}</div>
            <div class="time">
            Added: ${task.time}<br>
            Completed: ${task.completedTime}
            </div>

            <div class="actions">
                <button class="delete" onclick="deleteCompleted(${index})">Delete</button>
            </div>
        `;

        completedList.appendChild(li);

    });

}

function completeTask(index) {

    let task = pendingTasks.splice(index, 1)[0];

    task.completedTime = new Date().toLocaleString();

    completedTasks.push(task);

    saveTasks();
    displayTasks();

}

function editTask(index) {

    let newTask = prompt("Edit Task", pendingTasks[index].text);

    if (newTask !== null && newTask.trim() !== "") {

        pendingTasks[index].text = newTask;

        saveTasks();
        displayTasks();
    }

}

function deletePending(index) {

    pendingTasks.splice(index, 1);

    saveTasks();
    displayTasks();

}

function deleteCompleted(index) {

    completedTasks.splice(index, 1);

    saveTasks();
    displayTasks();

}

displayTasks();