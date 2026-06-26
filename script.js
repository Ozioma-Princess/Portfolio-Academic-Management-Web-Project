document.addEventListener("DOMContentLoaded", () => {

    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskList = document.getElementById("taskList");

    // Load saved tasks when page loads
    loadTasks();

    // Add task button click
    addTaskBtn.addEventListener("click", addTask);

    // Add task when Enter is pressed
    taskInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            addTask();
        }
    });

    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === "") {
            alert("Please enter a task.");
            return;
        }

        createTaskRow(taskText, "Pending", "");
        saveTasks();

        taskInput.value = "";
        taskInput.focus();
    }

function updateStatusColor(select) {

    select.classList.remove(
        "status-pending",
        "status-progress",
        "status-completed",
        "status-delayed"
    );

    switch (select.value) {

        case "Pending":
            select.classList.add("status-pending");
            break;

        case "In Progress":
            select.classList.add("status-progress");
            break;

        case "Completed":
            select.classList.add("status-completed");
            break;

        case "Delayed":
            select.classList.add("status-delayed");
            break;
    }
}

    function createTaskRow(task, status, note) {

        const row = document.createElement("tr");

        // Task Column
        const taskCell = document.createElement("td");
        taskCell.textContent = task;

        // Status Column
        const statusCell = document.createElement("td");

        const statusSelect = document.createElement("select");

        const statuses = [
            "Pending",
            "In Progress",
            "Completed",
            "Delayed"
        ];

        statuses.forEach(item => {
            const option = document.createElement("option");
            option.value = item;
            option.textContent = item;

            if (item === status) {
                option.selected = true;
            }

            statusSelect.appendChild(option);
        });

        statusSelect.addEventListener("change", function() {
            saveTasks();
            updateStatusColor(this);
        });

        statusCell.appendChild(statusSelect);

        // Note Column
        const noteCell = document.createElement("td");

        const noteInput = document.createElement("input");
        noteInput.type = "text";
        noteInput.placeholder = "Add note...";
        noteInput.value = note;

        noteInput.addEventListener("input", saveTasks);

        noteCell.appendChild(noteInput);

        // Delete Column
        const deleteCell = document.createElement("td");

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", () => {
            row.remove();
            saveTasks();
        });

        deleteCell.appendChild(deleteBtn);

        // Add all cells to row
        row.appendChild(taskCell);
        row.appendChild(statusCell);
        row.appendChild(noteCell);
        row.appendChild(deleteCell);

        taskList.appendChild(row);
    }

    function saveTasks() {

        const tasks = [];

        document.querySelectorAll("#taskList tr").forEach(row => {

            const task = row.cells[0].textContent;

            const status = row.cells[1]
                .querySelector("select")
                .value;

            const note = row.cells[2]
                .querySelector("input")
                .value;

            tasks.push({
                task,
                status,
                note
            });
        });

        localStorage.setItem(
            "academicPlannerTasks",
            JSON.stringify(tasks)
        );
    }

    function loadTasks() {

        const savedTasks = JSON.parse(
            localStorage.getItem("academicPlannerTasks")
        ) || [];

        savedTasks.forEach(task => {
            createTaskRow(
                task.task,
                task.status,
                task.note
            );
        });
    }

});


const contactForm = document.querySelector("form");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    // Name validation (letters and spaces only)
    const namePattern = /^[A-Za-z\s]+$/;

    if (!namePattern.test(name)) {
        alert("Name must contain only letters and spaces.");
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Phone validation (numbers only)
    const phonePattern = /^[0-9]+$/;

    if (!phonePattern.test(phone)) {
        alert("Phone number must contain numbers only.");
        return;
    }

    // Message validation
    if (message.length < 50) {
        alert("Message must be at least 50 characters long.");
        return;
    }

alert("Form submitted successfully!");
contactForm.reset();

    // Submit form after validation
    contactForm.submit();
});