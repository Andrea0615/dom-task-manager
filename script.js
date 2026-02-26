const addBtn = document.getElementById("add-btn");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const counter = document.getElementById("task-counter");


function updateCounter() {
  const tasks = document.querySelectorAll("li");
  counter.textContent = "Total Tasks: " + tasks.length;
}


addBtn.addEventListener("click", function () {

  const taskText = taskInput.value;

  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.classList.add("remove-btn");

  removeBtn.addEventListener("click", function () {
    li.remove();
    updateCounter();
  });

  li.appendChild(removeBtn);
  taskList.appendChild(li);

  taskInput.value = "";

  updateCounter();
});