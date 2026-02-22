const cl = console.log;

let todoarr = [
    {
        todoItem: "Angular",
        todoId: "876",
    },

    {
        todoItem: "Node",
        todoId: "678",
    }
];

const todoContainer = document.getElementById('todoContainer')
const todoForm = document.getElementById('todoForm')
const todoItem = document.getElementById('todoItem')
const addTodobtn = document.getElementById('addTodobtn')
const updatetodobtn = document.getElementById('updatetodobtn')

// Read Data
function createLists(arr) {
    let result = ` <ul class="list-group">`;
    arr.forEach((ele) => {
        result += `<li id="${ele.todoId}"class="list-group-item d-flex justify-content-between">
                            <strong>${ele.todoItem}</strong>
                            <div>
                                <i onclick="onEdit(this)"
                                class="fa-solid fa-pen-to-square fa-2x text-primary" role="button"></i>
                                <i onclick="onRemove(this)"
                                class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                            </div>
                        </li>`
    })
    result += ` </ul>`
    const todoContainer = document.getElementById('todoContainer')
    todoContainer.innerHTML = result;

}
createLists(todoarr);


//carate unid
const uuid = () => {
    return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
        /[xy]/g,
        character => {
            const random = (Math.random() * 16) | 0
            const value = character === 'x' ? random : (random & 0x3) | 0x8
            return value.toString(16)
        }
    )
}

function ontodosubmit(eve) {
    eve.preventDefault()
    let todoobj = {
        todoItem: todoItem.value,
        todoId: uuid()
    }
    todoForm.reset()
    todoarr.unshift(todoobj);
    //createLists(todoarr)//it will create all old li and create one new  li
    // only one li crate and add in ui


    let li = document.createElement('li')
    li.id = todoobj.todoId;
    li.className = `list-group-item d-flex justify-content-between align-items-center`;
    li.innerHTML = ` <strong>${todoobj.todoItem}</strong>
                            <div>
                                <i onclick="onEdit(this)"
                                class="fa-solid fa-pen-to-square fa-2x text-primary" role="button"></i>
                                <i  onclick="onRemove(this)"
                                class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                            </div>`
    let ul = document.querySelector('#todoContainer ul')
    ul.prepend(li);

    Swal.fire({
        title: `New Todo Item  ${todoobj.todoItem} Is Added Sucessfully !!!`,
        timer: 3000
    })
}


// delete

function onRemove(ele) {
    let REMOVE_ID = ele.closest('li').id;
    let getconfirm = confirm(
        `Are You Sure,You Want To Remove The id Item With Id ${REMOVE_ID}`);
    if (getconfirm) {
        let getindex = todoarr.findIndex((t) => {
            return t.todoId == REMOVE_ID
        })
        todoarr.splice(getindex, 1)
        ele.closest('li').remove()
    }
}


//edit/update
let EDIT_ID;
function onEdit(ele) {
    EDIT_ID = ele.closest('li').id;
    let EDIT_OBJ = todoarr.find(t => t.todoId === EDIT_ID)


    todoItem.value = EDIT_OBJ.todoItem;
    addTodobtn.classList.add('d-none')
    updatetodobtn.classList.remove('d-none')

}

function ontodoupdatebtn() {
    let UPDATED_TODO = {
        todoItem: todoItem.value,
        todoId: EDIT_ID
    }

    todoForm.reset()

    let getindex = todoarr.findIndex((t) => {
        return t.todoId === EDIT_ID
    })
    todoarr[getindex] = UPDATED_TODO
    updatetodobtn.classList.add('d-none')
    addTodobtn.classList.remove('d-none')

    let li = document.getElementById(EDIT_ID).firstElementChild
    li.innerHTML = UPDATED_TODO.todoItem
}

todoForm.addEventListener('submit', ontodosubmit)
updatetodobtn.addEventListener('click', ontodoupdatebtn)

