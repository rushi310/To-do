const cl = console.log;

const todoForm = document.getElementById("todoForm");
const todoItem = document.getElementById("todoItem");
const addTodoBtn = document.getElementById("addTodoBtn");
const updateTodoBtn = document.getElementById("updateTodoBtn");

let todoArr;
if (localStorage.getItem("todoArr")) {
    todoArr = JSON.parse(localStorage.getItem("todoArr"));
} else {
    todoArr = [];
}
cl(todoArr);

const createLists = (arr) => {
    let result = "";
    arr.forEach((todo) => {
        result += `<li class="list-group-item d-flex justify-content-between" id="${todo.todoId}">
		<strong>${todo.todoItem}</strong>
		<div>
		<i class="fa-solid fa-pen-to-square fa-1x text-success mr-2" onclick="onEdit(this)"></i>
		<i class="fa-solid fa-trash fa-1x text-danger" onclick="onRemove(this)" ></i>
		</div>
		</li>`;
    });
    const todoList = document.getElementById("todoList");

    todoList.innerHTML = result;
};
createLists(todoArr);

const onRemove = (ele) => {
    let REMOVE_ID = ele.closest("li").id;

    Swal.fire({
        title: "Are you sure?",
        text: "You want to remove this Todo?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#28a745",
        cancelButtonColor: "#dc3545",
        confirmButtonText: "Yes, Remove it!"
    }).then((result) => {
        if (result.isConfirmed) {
            let getIndex = todoArr.findIndex((t) => t.todoId === REMOVE_ID);
            todoArr.splice(getIndex, 1);

            localStorage.setItem("todoArr", JSON.stringify(todoArr));
            ele.closest("li").remove();

            Swal.fire("Deleted!", "Your todo has been removed.", "success");
        }
    });
};


let EDIT_ID = "";
const onEdit = (ele) => {
    EDIT_ID = ele.closest("li").id; //get edit id
    cl(EDIT_ID);

    // get edit obj....................
    let gana = todoArr.find((t) => t.todoId === EDIT_ID);
    cl(gana);

    // patch in Form.................................
    todoItem.value = gana.todoItem;

    // store EDIT_ID in localStorage.............................
    localStorage.setItem("EDIT_ID", EDIT_ID);

    // hide addBtn and Show updateBtn.................
    addTodoBtn.classList.add("d-none");
    updateTodoBtn.classList.remove("d-none");
};

function onTodoUodate(eve) {
    // update id..........................
    let UPDATE_ID = localStorage.getItem("EDIT_ID");
    cl("UPDATE_ID", UPDATE_ID);

    let UPDATE_OBJ = {
        todoItem: todoItem.value,
        todoId: UPDATE_ID,
    };

    cl(UPDATE_ID);
    todoForm.reset();

    // update/replace in Array......................

    let getIndex = todoArr.findIndex((t) => t.todoId === UPDATE_ID);
    cl(getIndex);
    todoArr[getIndex] = UPDATE_OBJ;

    // update in localStorage ................
    localStorage.setItem("todoArr", JSON.stringify(todoArr));

    // update in UI ......................
    let li = document.getElementById(UPDATE_ID);
    li.firstElementChild.innerText = UPDATE_OBJ.todoItem;

    todoForm.reset();

    updateTodoBtn.classList.add("d-none");
    addTodoBtn.classList.remove("d-none");

    Swal.fire({
        title: "Updeted",
        text: "Todo Item  has been Updated Successfully.",
        timer: 3000,
        icon: "success",
    });
}

function onSubEve(eve) {
    eve.preventDefault();
    // cl(eve) .................

    let todoobj = {
        todoItem: todoItem.value,
        todoId: Date.now().toString(),
    };

    todoForm.reset();
    // add in Array.........................
    todoArr.push(todoobj);

    // update/add in Array in localStorage(db)............
    localStorage.setItem("todoArr", JSON.stringify(todoArr));

    let li = document.createElement("li");
    li.id = todoobj.todoId;
    li.className = `list-group-item d-flex justify-content-between`;

    li.innerHTML = `
	<strong>${todoobj.todoItem}</strong>
    <div>
      <i class="fa-solid fa-pen-to-square fa-1x text-success mr-2" onclick="onEdit(this)"></i>
      <i class="fa-solid fa-trash fa-1x text-danger" onclick="onRemove(this)" ></i>
    </div>
	`;
    todoList.append(li);

    Swal.fire({
        title: "New todo Item Added successfully!!!",
        icon: "success",
        timer: 1500,
    });
}

updateTodoBtn.addEventListener("click", onTodoUodate);
todoForm.addEventListener("submit", onSubEve);
