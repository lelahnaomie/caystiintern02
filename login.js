function entry() {
  var department = document.getElementById("department").value;

  var username = document.getElementById("name").value;

  if (verifyCredentials(department, username)) {
    redirectToToDoList(department);
  } else {
    alert("Invalid credentials. Please try again.");
  }
}

function verifyCredentials(department, username) {
  if (department === "trainer" && username === "Ange") {
    return true;
  } else if (department === "accountant" && username === "Marie-Laure") {
    return true;
  } else if (department === "communication manager" && username === "Divine") {
    return true;
  } else if (department === "designer" && username === "Jordan") {
    return true;
  } else if (department === "training manager" && username === "Excelle") {
    return true;
  } else {
    return false;
  }
}

function redirectToToDoList(department) {
  switch (department) {
    case "trainer":
      window.location.href = "trainer-todolist.html";
      break;
    case "accountant":
      window.location.href = "accountant-todolist.html";
      break;
    case "communication manager":
      window.location.href = "commmanager-todolist.html";
      break;
    case "designer":
      window.location.href = "designer-todolist.html";
      break;
    case "training manager":
      window.location.href = "manager-todolist.html";
      break;
    default:
      break;
  }
}