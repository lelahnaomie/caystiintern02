function Addtask() {
  var daySelect = document.getElementById("daySelect");
  var selectedDay = daySelect.value;
  var taskInput = document.getElementById("taskInput");
  var task = taskInput.value;

  if (task.trim() === "") {
    alert("Please enter a task.");
    return;
  }

  var listContainer = document.getElementById(selectedDay + "List");
  var li = document.createElement("li");
  li.appendChild(document.createTextNode(task));
  listContainer.appendChild(li);

  taskInput.value = "";
  saveData();
}

var listContainers = document.getElementsByClassName("list-container");

for (var i = 0; i < listContainers.length; i++) {
  listContainers[i].addEventListener("click", function (e) {
    if (e.target.tagName === "LI" || e.target.tagName === "SPAN") {
      e.target.classList.toggle("checked");
    }
    if (e.target.tagName === "SPAN") {
      e.target.parentNode.remove();
    }
    saveData(); 
  });
}

function saveData() {
  var listContainers = document.getElementsByClassName("list-container");
  var data = {};

  for (var i = 0; i < listContainers.length; i++) {
    var listId = listContainers[i].id;
    var taskItems = listContainers[i].getElementsByTagName("li");

    var tasks = [];
    for (var j = 0; j < taskItems.length; j++) {
      tasks.push(taskItems[j].innerText);
    }

    data[listId] = tasks;
  }

  localStorage.setItem("data", JSON.stringify(data));
}

function showData() {
  var data = localStorage.getItem("data");

  if (data) {
    data = JSON.parse(data);

    for (var listId in data) {
      var listContainer = document.getElementById(listId);

      if (listContainer) {
        var tasks = data[listId];

        for (var i = 0; i < tasks.length; i++) {
          var li = document.createElement("li");
          li.appendChild(document.createTextNode(tasks[i]));
          listContainer.appendChild(li);
        }
      }
    }
  }
}

showData();