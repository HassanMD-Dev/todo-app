const adTodo = document.getElementById("adTodo");
const addBtn = document.getElementById("addBtn");
const ulList = document.getElementById("ulList");
const deleteAllBtn = document.getElementById("deleteAllBtn");
let isEdit = false;
let editEle = null;
const addTodoHandler = (icon, title, text) => {
  if (!adTodo.value.trim()) {
    alertHandler({
      title: "Error",
      text: "Please fill input field",
      icon: "error",
    });
  } else {
    if (isEdit) {
      editEle.querySelector(".text").innerText = adTodo.value;
      isEdit = false;
      editEle = null;
      addBtn.innerText = "Add";
      adTodo.value = "";
      alertHandler({
        title: "Success",
        text: "Task Updated Succcessfully",
        icon: "success",
      });
      return;
    } else {
      const addElem = `<li>
              <span class="text">${adTodo.value}</span>    
                  <span>
                    <i class="fa-regular fa-pen-to-square edit" onclick="editHandler(this)"></i
                    ><i class="fa-solid fa-trash delete" onclick="deleteHandler(this)"></i>
                  </span>
                </li>`;
      ulList.innerHTML += addElem;
      alertHandler({
        title: "Ok",
        text: "Task Added Successfully",
        icon: "success",
      });
      adTodo.value = "";
    }
  }
};
const editHandler = (e) => {
  editEle = e.parentNode.parentNode;
  adTodo.value = editEle.querySelector(".text").innerText;
  addBtn.innerText = "Update";
  isEdit = true;
  // addBtn.innerText = "Add";
};
const deleteHandler = (e) => {
  let removeEle = e.parentNode.parentNode;
  alertHandler({
    title: "Deleted",
    text: "Task Deleted Successfully",
    icon: "success",
  });
  removeEle.remove();
};
const alertHandler = ({ icon, title, text }) => {
  Swal.fire({
    icon: icon,
    text: text,
    title: title,
  });
};
const deleteAllHandler = () => {
  if (ulList.children.length === 0) {
    alertHandler({
      title: "Error",
      text: "No Task Found",
      icon: "error",
    });
  } else {
    ulList.innerHTML = "";
    alertHandler({
      title: "Delete All",
      text: "All Task Deleted Successfully",
      icon: "success",
    });
  }
};
addBtn.addEventListener("click", addTodoHandler);
deleteAllBtn.addEventListener("click", deleteAllHandler);
