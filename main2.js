// Get references to the list containers of all the days
const listcontainer = document.getElementById('listcontainer');
const listcontainer1= document.getElementById('listcontainer1');
const listcontainer2 = document.getElementById('listcontainer2');
const listcontainer3 = document.getElementById('listcontainer3');
const listcontainer4= document.getElementById('listcontainer4');

// Function to add a task for a specific day
function AddTask(listContainer) {
  // Retrieve the value from the input box
  const taskValue = inputBox.value.trim();

  if (taskValue === '') {
    alert('You must add a task!');
  } else {
    // Create a new list item and set its innerHTML
    const li = document.createElement('li');
    li.innerHTML = taskValue;

    // Append the new list item to the specified list container
    listContainer.appendChild(li);

    // Create a delete button (span element)
    const span = document.createElement('span');
    span.innerHTML = '\u00d7';

    // Append the delete button to the new list item
    li.appendChild(span);
  }

  // Clear the input box
  inputBox.value = '';

  // Save the data to local storage
  saveData();
}

// Event listener for the document's click event
document.addEventListener('click', function (e) {
  const clickedListContainer = e.target.closest('.listcontainer');
  if (clickedListContainer) {
    const listContainer = getListContainerForDay(clickedListContainer.id);
    if (listContainer) {
      handleListContainerClick(e, listContainer);
    }
  }
}, false);

// Function to get the list container for a specific day based on its ID
function getListContainerForDay(dayId) {
  switch (dayId) {
    case 'listcontainer':
      return listcontainer;
    case 'listcontainer1':
      return listcontainer1;
    case 'listcontainer2':
      return listcontainer2;
    case 'listcontainer3':
      return listcontainer3;
    case 'listcontainer4':
      return listcontainer4;
    default:
      return null;
  }
}

// Function to handle click events on the list containers
function handleListContainerClick(e, listContainer) {
  if (e.target.tagName === 'LI') {
    e.target.classList.toggle('checked');
    const nextListContainer = getNextListContainer(listContainer);
    if (nextListContainer) {
      nextListContainer.appendChild(e.target);
      saveData();
    }
  } else if (e.target.tagName === 'SPAN') {
    e.target.parentElement.remove();
    saveData();
  }
}

// Function to get the next list container for a given list container
function getNextListContainer(listContainer) {
  switch (listContainer) {
    case listcontainer:
      return listcontainer1;
    case listcontainer1:
      return listcontainer2;
    case listcontainer2:
      return listcontainer3;
    case listcontainer3:
      return listcontainer4;
    case listcontainer4:
      return null; // No more days after Friday
    default:
      return null;
  }
}

// Function to save data to local storage
function saveData() {
  localStorage.setItem('dataMonday', listcontainer.innerHTML);
  localStorage.setItem('dataTuesday', listcontainer1.innerHTML);
  localStorage.setItem('dataWednesday', listcontainer2.innerHTML);
  localStorage.setItem('dataThursday', listcontainer3.innerHTML);
  localStorage.setItem('dataFriday', listcontainer4.innerHTML);
}

// Function to load data from local storage
function loadData() {
  const savedDataMonday = localStorage.getItem('dataMonday');
  const savedDataTuesday = localStorage.getItem('dataTuesday');
  const savedDataWednesday = localStorage.getItem('dataWednesday');
  const savedDataThursday = localStorage.getItem('dataThursday');
  const savedDataFriday = localStorage.getItem('dataFriday');

  if (savedDataMonday) {
    listcontainer.innerHTML = savedDataMonday;
  }
  if (savedDataTuesday) {
    listcontainer1.innerHTML = savedDataTuesday;
  }
  if (savedDataWednesday) {
    listcontainer2.innerHTML = savedDataWednesday;
  }
  if (savedDataThursday) {
    listcontainer3.innerHTML = savedDataThursday;
  }
  if (savedDataFriday) {
    listcontainer3.innerHTML = savedDataFriday;
  }
}

// Load data from local storage on page load
loadData();