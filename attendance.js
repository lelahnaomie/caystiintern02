function saveAttendance() {
  var name = document.getElementById("name").value;
  var timeIn = document.getElementById("timeIn").value;
  var timeOut = document.getElementById("timeOut").value;

  if (name !== "" && timeIn !== "" && timeOut !== "") {
    var attendanceData = {
      name: name,
      timeIn: timeIn,
      timeOut: timeOut
    };

    var savedAttendance = JSON.parse(localStorage.getItem("attendance")) || [];

    savedAttendance.push(attendanceData);

    localStorage.setItem("attendance", JSON.stringify(savedAttendance));

    document.getElementById("name").value = "";
    document.getElementById("timeIn").value = "";
    document.getElementById("timeOut").value = "";

    displaySavedAttendance();
  }
}

function displaySavedAttendance() {
  var savedAttendance = JSON.parse(localStorage.getItem("attendance")) || [];
  var tableBody = document.getElementById("attendanceTableBody");
  tableBody.innerHTML = "";

  savedAttendance.forEach(function(record, index) {
    var row = document.createElement("tr");

    var nameCell = document.createElement("td");
    nameCell.textContent = record.name;

    var timeInCell = document.createElement("td");
    timeInCell.textContent = record.timeIn;

    var timeOutCell = document.createElement("td");
    timeOutCell.textContent = record.timeOut;

    var actionsCell = document.createElement("td");

    var editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit-button";
    editButton.setAttribute("onclick", "editAttendance(" + index + ")");

    var deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";
    deleteButton.setAttribute("onclick", "deleteAttendance(" + index + ")");

    actionsCell.appendChild(editButton);
    actionsCell.appendChild(deleteButton);

    row.appendChild(nameCell);
    row.appendChild(timeInCell);
    row.appendChild(timeOutCell);
    row.appendChild(actionsCell);

    tableBody.appendChild(row);
  });
}

function editAttendance(index) {
  var savedAttendance = JSON.parse(localStorage.getItem("attendance")) || [];
  var record = savedAttendance[index];

  if (record) {
    document.getElementById("name").value = record.name;
    document.getElementById("timeIn").value = record.timeIn;
    document.getElementById("timeOut").value = record.timeOut;

    // Remove the edited record
    savedAttendance.splice(index, 1);
    localStorage.setItem("attendance", JSON.stringify(savedAttendance));

    displaySavedAttendance();
  }
}

function deleteAttendance(index) {
  var savedAttendance = JSON.parse(localStorage.getItem("attendance")) || [];

  // Remove the deleted record
  savedAttendance.splice(index, 1);
  localStorage.setItem("attendance", JSON.stringify(savedAttendance));

  displaySavedAttendance();
}
window.addEventListener("load", function() {
  var currentDate = new Date();
  var formattedDate = currentDate.toDateString();
  document.getElementById("date-display").textContent = "Attendance System - " + formattedDate;
  displaySavedAttendance();
});
