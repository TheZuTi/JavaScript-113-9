// ****** SELECT ITEMS **********
const form = document.querySelector(".grocery-form");
const grocery = document.getElementById("grocery");
const alertBox = document.querySelector(".alert");
const submitBtn = document.querySelector(".submit-btn");
const container = document.querySelector(".grocery-container");
const list = document.querySelector(".grocery-list");
const clearBtn = document.querySelector(".clear-btn");

// edit option
let editElement;
let editFlag = false;
let editID = "";

// ****** EVENT LISTENERS **********
form.addEventListener("submit", addItem);
clearBtn.addEventListener("click", clearItems);
window.addEventListener("DOMContentLoaded", setupItems);

// ****** FUNCTIONS **********
function addItem(e) {
  e.preventDefault();
  const value = grocery.value.trim();
  const id = new Date().getTime().toString();

  if (value && !editFlag) {
    // створення нового елемента
    createListItem(id, value);
    container.classList.add("show-container");
    addToLocalStorage(id, value);
    setBackToDefault();
    showAlert("Продукт додано до списку", "success");
  } else if (value && editFlag) {
    // редагування існуючого елемента
    editElement.innerHTML = value;
    editLocalStorage(editID, value);
    setBackToDefault();
    showAlert("Значення змінено", "success");
  } else {
    showAlert("Будь ласка, введіть значення", "danger");
  }
}

function showAlert(text, action) {
  alertBox.textContent = text;
  alertBox.classList.add(`alert-${action}`);
  setTimeout(() => {
    alertBox.textContent = "";
    alertBox.classList.remove(`alert-${action}`);
  }, 1500);
}

function clearItems() {
  const items = document.querySelectorAll(".grocery-item");
  items.forEach((item) => list.removeChild(item));
  container.classList.remove("show-container");
  localStorage.removeItem("list");
  showAlert("Список порожній", "danger");
  setBackToDefault();
}

function deleteItem(e) {
  const element = e.currentTarget.parentElement.parentElement;
  const id = element.dataset.id;
  list.removeChild(element);
  if (list.children.length === 0) {
    container.classList.remove("show-container");
  }
  showAlert("Продукт видалено", "danger");
  removeFromLocalStorage(id);
  setBackToDefault();
}

function editItem(e) {
  const element = e.currentTarget.parentElement.parentElement;
  editElement = e.currentTarget.parentElement.previousElementSibling;
  grocery.value = editElement.innerHTML;
  editFlag = true;
  editID = element.dataset.id;
  submitBtn.textContent = "Редагувати";
}

function setBackToDefault() {
  grocery.value = "";
  editFlag = false;
  editID = "";
  submitBtn.textContent = "Додати";
}

// ****** LOCAL STORAGE **********
function addToLocalStorage(id, value) {
  const groceryItem = { id, value };
  const items = getLocalStorage();
  items.push(groceryItem);
  localStorage.setItem("list", JSON.stringify(items));
}

function getLocalStorage() {
  return localStorage.getItem("list")
    ? JSON.parse(localStorage.getItem("list"))
    : [];
}

function removeFromLocalStorage(id) {
  let items = getLocalStorage();
  items = items.filter((item) => item.id !== id);
  localStorage.setItem("list", JSON.stringify(items));
}

function editLocalStorage(id, value) {
  let items = getLocalStorage();
  items = items.map((item) => {
    if (item.id === id) {
      item.value = value;
    }
    return item;
  });
  localStorage.setItem("list", JSON.stringify(items));
}

// ****** SETUP ITEMS **********
function setupItems() {
  const items = getLocalStorage();
  if (items.length > 0) {
    items.forEach((item) => createListItem(item.id, item.value));
    container.classList.add("show-container");
  }
}

function createListItem(id, value) {
  const element = document.createElement("article");
  element.classList.add("grocery-item");
  element.setAttribute("data-id", id);
  element.innerHTML = `
    <p class='title'>${value}</p>
    <div class='btn-container'>
      <button type="button" class='edit-btn'>
        <i class='fas fa-edit'></i>
      </button>
      <button type="button" class='delete-btn'>
        <i class='fas fa-trash'></i>
      </button>
    </div>
  `;
  const deleteBtn = element.querySelector(".delete-btn");
  const editBtn = element.querySelector(".edit-btn");
  deleteBtn.addEventListener("click", deleteItem);
  editBtn.addEventListener("click", editItem);
  list.append(element);
}