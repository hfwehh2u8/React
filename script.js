let addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", () => {

    let input = document.getElementById("taskInput");

    if (input.value === "") {
        alert("Please enter a task");
        return;
    }

    let ul = document.getElementById("taskList");

    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.innerText = input.value;
    li.appendChild(taskText);

    ul.appendChild(li);
    input.value = "";

    let delBtn = document.createElement("button");
    delBtn.classList.add("delete-btn");
    delBtn.innerText = "Delete";

    delBtn.addEventListener("click", () => {
        ul.removeChild(li);
        updateTaskCount();
    });

    li.appendChild(delBtn);

    let done = document.createElement("button");
    done.classList.add("done-btn");
    done.innerText = "Done";

    done.addEventListener("click", () => {
        li.classList.toggle("completed");
    
    });

    li.appendChild(done);

    let editBtn = document.createElement("button");
    editBtn.classList.add("edit-btn");
    editBtn.innerText = "Edit";

    editBtn.addEventListener("click", () => {
        let newTask = prompt("Enter new task", taskText.innerText);
        if (newTask !== null && newTask.trim() !== "") {
            taskText.textContent = newTask;
        }
    });

    li.appendChild(editBtn);

    updateTaskCount();
});


function updateTaskCount() {
    let ul = document.getElementById("taskList");
    let count = ul.children.length;

    document.getElementById("taskCount").innerText =
        "Number of tasks = " + count;
}