const cl = console.log;
const stdContainer = document.getElementById('stdContainer') 
const stdForm = document.getElementById('stdForm') 
const stdAddBtn = document.getElementById('stdAddBtn') 
const stdUpdatedBtn = document.getElementById('stdUpdatedBtn') 
const fnameControl = document.getElementById('fname') 
const lnameControl = document.getElementById('lname') 
const emailControl = document.getElementById('email') 
const contactControl = document.getElementById('contact') 



let stdArr = [
    {
        fname: 'Adesh',
        lname: 'kadam',
        email: 'adesh@gmail.com',
        contact: '987654321',
        stdId: '6edf782c-2b0d-4fc8-b013-5468a45891fb'
    },
    {
        fname: 'Durgesh',
        lname: 'Ahire',
        email: 'durgesh@gmail.com',
        contact: '4737279483',
        stdId: '678978798c-2b0d-4fc8-b013-5468a45891fb'
    },
    {
        fname: 'Shreyas',
        lname: 'Shete',
        email: 'shete@gmail.com',
        contact: '6382846236',
        stdId: 'ee08e859-7c9e-40dd-9b92-2b698dbf9db7'
    }
]

function snackbar(msg){
    Swal.fire({
        title: msg,
        icon: 'success',
        timer: 3000
    })
}

const uuid = () => {
    return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(/[xy]/g, character => {
        const random = (Math.random() * 16) | 0
        const value = character === 'x'
            ? random
            : (random & 0x3) | 0x8

        return value.toString(16)
    })
}


function createStdTrs(arr) {
    let result = ''
    arr.forEach((ele, i) => {
        result += ` <tr id="${ele.stdId}">
                        <td>${i + 1}</td>
                        <td>${ele.fname} ${ele.lname}</td>
                        <td>${ele.email}</td>
                        <td>${ele.contact}</td>
                        <td class="text-center">
                            <i onClick = "onEdit(this)" role="button" class="fa-solid fa-pen-to-square fa-2x text-success"></i>
                        </td>
                        <td class="text-center">
                            <i onClick = "onRemove(this)" role="button" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                        </td>
                    </tr>
                    
                `
    })

    stdContainer.innerHTML = result
}


function onRemove(ele){
    // get remove ID
    let REMOVE_ID = ele.closest('tr').id;
    let getConfirm = confirm(`Are you sure, you want to remove the student with id ${REMOVE_ID}`)
    if(getConfirm){
        // get the index no of the object
        let getIndex = stdArr.findIndex(s => s.stdId === REMOVE_ID)
        // remove object from array by using above index number
        let std = stdArr.splice(getIndex, 1)
        cl(std[0])
        // remove tr from UI

        ele.closest('tr').remove()
        let allTds = [...document.querySelectorAll('#stdContainer tr td:first-child')]
        allTds.forEach((td, i) => {
            td.innerText = i + 1
        })

        snackbar(`The student ${std[0].fname} ${std[0].lname} is removed successfully !!!`)
    }
}
let EDIT_ID
function onEdit(ele){
    EDIT_ID = ele.closest('tr').id
    let EDIT_OBJ = stdArr.find(s => s.stdId === EDIT_ID)
    fnameControl.value = EDIT_OBJ.fname;
    lnameControl.value = EDIT_OBJ.lname;
    emailControl.value = EDIT_OBJ.email;
    contactControl.value = EDIT_OBJ.contact;
    stdAddBtn.classList.add('d-none')
    stdUpdatedBtn.classList.remove('d-none')
}


createStdTrs(stdArr)


function onStdAdd(eve){
    eve.preventDefault()
    let stdObj = {
        fname: fnameControl.value,
        lname: lnameControl.value,
        email: emailControl.value,
        contact: contactControl.value,
        // stdId: Date.now().toString()
        stdId: uuid()
    }
    stdForm.reset()
    stdArr.push(stdObj) // obj added in DB
    // createStdTrs(stdArr)
    let tr = document.createElement('tr')
    tr.id = stdObj.stdId;
    tr.innerHTML = `    <td>${stdArr.length}</td>
                        <td>${stdObj.fname} ${stdObj.lname}</td>
                        <td>${stdObj.email}</td>
                        <td>${stdObj.contact}</td>
                        <td class="text-center">
                            <i onClick="onEdit(this)" role="button" class="fa-solid fa-pen-to-square fa-2x text-success"></i>
                        </td>
                        <td class="text-center">
                            <i onClick="onRemove(this)" role="button" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                        </td>
                    `
    stdContainer.append(tr) //Document Object
    snackbar(
        `New Student ${stdObj.fname} ${stdObj.lname} is added successfully !!!`
    )


}


function onStdUpdate(){
    // get UPDATED_OBJ from FORM_CONTROLS
    let UPDATED_OBJ = {
        fname : fnameControl.value,
        lname : lnameControl.value,
        email : emailControl.value,
        contact : contactControl.value,
        stdId : EDIT_ID
    }

    cl(UPDATED_OBJ)
    stdForm.reset();

    // Get Index Number of Object
    let getIndex = stdArr.findIndex( s => s.stdId === EDIT_ID)

    //Update the object in array
    stdArr[getIndex] = UPDATED_OBJ

    // update in UI

    let tr = [...document.getElementById(EDIT_ID).children]
    tr[1].innerText = `${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname}`
    tr[2].innerText = UPDATED_OBJ.email
    tr[3].innerText = UPDATED_OBJ.contact
    stdAddBtn.classList.remove('d-none')
    stdUpdatedBtn.classList.add('d-none')
    snackbar(`The student ${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname} is updated successfully !!!`)
}



stdForm.addEventListener('submit',onStdAdd)
stdUpdatedBtn.addEventListener('click',onStdUpdate)










