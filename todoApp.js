// Get all required DOM elements
const taskForm = document.getElementById("task-form");
const confirmCloseDialog = document.getElementById("confirm-close-dialog");
const openTaskFormBtn = document.getElementById("open-task-form-btn");
const closeTaskFormBtn = document.getElementById("close-task-form-btn");
const addOrUpdateTaskBtn = document.getElementById("add-or-update-task-btn");
const cancelBtn = document.getElementById("cancel-btn");
const discardBtn = document.getElementById("discard-btn");
const tasksContainer = document.getElementById("tasks-container");
const titleInput = document.getElementById("title-input");
const dateInput = document.getElementById("date-input");
const descriptionInput = document.getElementById("description-input");


// Initialize task data and current task
// Load tasks from localStorage, or start with an empty array
const taskData = JSON.parse(localStorage.getItem("data")) || [];

// Holds the currently selected/edited task object
let currentTask = {};


// Utility function to clean up input values
const removeSpecialChars = (val) => {
  // Trim extra spaces and remove special characters (except dashes and spaces)
  return val.trim().replace(/[^A-Za-z0-9\-\s]/g, '');
};


// Add a new task or update an existing one
const addOrUpdateTask = () => {
  // Ensure that the title field is not empty
  if (!titleInput.value.trim()) {
    alert("Please provide a title");
    return;
  }

  // Check if the current task already exists in taskData
  const dataArrIndex = taskData.findIndex((item) => item.id === currentTask.id);

  // Create a new task object with cleaned input values
  const taskObj = {
    id: `${removeSpecialChars(titleInput.value).toLowerCase().split(" ").join("-")}-${Date.now()}`,
    title: removeSpecialChars(titleInput.value),
    date: dateInput.value,
    description: removeSpecialChars(descriptionInput.value),
  };

  // If new task, add to the beginning of the array
  // Otherwise, update the existing one
  if (dataArrIndex === -1) {
    taskData.unshift(taskObj);
  } else {
    taskData[dataArrIndex] = taskObj;
  }

  // Save updated task list to localStorage
  localStorage.setItem("data", JSON.stringify(taskData));

  // Refresh the displayed list of tasks
  updateTaskContainer();

  // Reset the form
  reset();
};

// Render all tasks inside the task container

const updateTaskContainer = () => {
  // Clear existing tasks in the container
  tasksContainer.innerHTML = "";

  // Loop through all tasks and render them as HTML elements
  taskData.forEach(({ id, title, date, description }) => {
    tasksContainer.innerHTML += `
      <div class="task" id="${id}">
        <p><strong>Title:</strong> ${title}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Description:</strong> ${description}</p>
        <button onclick="editTask(this)" type="button" class="btn">Edit</button>
        <button onclick="deleteTask(this)" type="button" class="btn">Delete</button> 
      </div>
    `;
  });
};


// Delete a task

const deleteTask = (buttonEl) => {
  // Find the task index based on its ID
  const dataArrIndex = taskData.findIndex(
    (item) => item.id === buttonEl.parentElement.id
  );

  // Remove the task element from the DOM
  buttonEl.parentElement.remove();

  // Remove the task from the array
  taskData.splice(dataArrIndex, 1);

  // Save the updated list to localStorage
  localStorage.setItem("data", JSON.stringify(taskData));
};


// Edit a task (load data into form fields)

const editTask = (buttonEl) => {
  // Find the selected task's index
  const dataArrIndex = taskData.findIndex(
    (item) => item.id === buttonEl.parentElement.id
  );

  // Store the current task in a variable for reference
  currentTask = taskData[dataArrIndex];

  // Populate the form fields with existing task data
  titleInput.value = currentTask.title;
  dateInput.value = currentTask.date;
  descriptionInput.value = currentTask.description;

  // Change button text to "Update Task"
  addOrUpdateTaskBtn.innerText = "Update Task";

  // Show the form
  taskForm.classList.toggle("hidden");
};


// Reset form to default state

const reset = () => {
  addOrUpdateTaskBtn.innerText = "Add Task"; // Reset button text
  titleInput.value = "";
  dateInput.value = "";
  descriptionInput.value = "";
  taskForm.classList.toggle("hidden"); // Hide form
  currentTask = {}; // Clear current task
};


// Load existing tasks on page load

if (taskData.length) {
  updateTaskContainer();
}

// Event listeners


// Show/hide task form when "Add New Task" button is clicked
openTaskFormBtn.addEventListener("click", () =>
  taskForm.classList.toggle("hidden")
);

// Handle close button logic (with unsaved change confirmation)
closeTaskFormBtn.addEventListener("click", () => {
  // Check if the user has entered or modified form values
  const formInputsContainValues = titleInput.value || dateInput.value || descriptionInput.value;
  const formInputValuesUpdated =
    titleInput.value !== currentTask.title ||
    dateInput.value !== currentTask.date ||
    descriptionInput.value !== currentTask.description;

  // If there are unsaved changes, show confirmation dialog
  if (formInputsContainValues && formInputValuesUpdated) {
    confirmCloseDialog.showModal();
  } else {
    // Otherwise, simply reset the form
    reset();
  }
});

// Cancel closing (close dialog without resetting form)
cancelBtn.addEventListener("click", () => confirmCloseDialog.close());

// Discard changes and reset form
discardBtn.addEventListener("click", () => {
  confirmCloseDialog.close();
  reset();
});

// Handle form submission (add or update task)
taskForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent page reload
  addOrUpdateTask();  // Add or update task data
});
