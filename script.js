// script.js

const taskInput = document.getElementById("taskInput");
const timeInput = document.getElementById("timeInput");
const taskList = document.getElementById("taskList");
const progress = document.getElementById("progress");
const progressText = document.getElementById("progressText");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask(){

  const taskText = taskInput.value.trim();
  const taskTime = timeInput.value;

  if(taskText === "" || taskTime === ""){
    alert("Please fill all fields");
    return;
  }

  const task = {
    text: taskText,
    time: taskTime,
    completed:false
  };

  tasks.push(task);

  saveTasks();

  displayTasks();

  taskInput.value = "";
  timeInput.value = "";
}

function displayTasks(){

  taskList.innerHTML = "";

  tasks.forEach((task,index)=>{

    const li = document.createElement("li");

    li.classList.add("task");

    if(task.completed){
      li.classList.add("completed");
    }

    li.innerHTML = `

      <div class="task-left">
        <strong>${task.text}</strong>
        <small>${task.time}</small>
      </div>

      <div class="task-buttons">

        <button class="complete-btn" onclick="toggleTask(${index})">
          ✓
        </button>

        <button class="delete-btn" onclick="deleteTask(${index})">
          ✕
        </button>

      </div>

    `;

    taskList.appendChild(li);

  });

  updateProgress();
}

function toggleTask(index){

  tasks[index].completed = !tasks[index].completed;

  saveTasks();

  displayTasks();
}

function deleteTask(index){

  tasks.splice(index,1);

  saveTasks();

  displayTasks();
}

function updateProgress(){

  const completedTasks = tasks.filter(task => task.completed).length;

  const totalTasks = tasks.length;

  const percentage =
    totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

  progress.style.width = percentage + "%";

  progressText.innerText = `${percentage}% Completed`;
}

function saveTasks(){

  localStorage.setItem("tasks", JSON.stringify(tasks));
}