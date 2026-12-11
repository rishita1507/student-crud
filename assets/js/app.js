const stdform=document.getElementById('stdform')
const fnameControl=document.getElementById('fname')
const lnameControl=document.getElementById('lname')
const emailControl=document.getElementById('email')
const contactControl=document.getElementById('contact')
const bloodgroupControl=document.getElementById('bloodGroup')
const student = document.getElementById('student')
const submitbtn=document.getElementById('submitbtn')
const updatebtn =document.getElementById('updatebtn')

let stdsArr = [
    {

        fname: "Rahul",
        lname: "Patil",
        email: "rahul@gmail.com",
        contact: "9876543210",
        bloodGroup: "A+",
        stdId:125
    },
    {

        fname: "Priya",
        lname: "Sharma",
        email: "priya@gmail.com",
        contact: "9876543211",
        bloodGroup: "B+",
        stdId:126
    },
    {

        fname: "Aman",
        lname: "Khan",
        email: "aman@gmail.com",
        contact: "9876543212",
        bloodGroup: "O+",
        stdId:127
    },
    {

        fname: "Sneha",
        lname: "Joshi",
        email: "sneha@gmail.com",
        contact: "9876543213",
        bloodGroup: "AB+",
        stdId:128
    },
    {

        fname: "Riya",
        lname: "Deshmukh",
        email: "riya@gmail.com",
        contact: "9876543214",
        bloodGroup: "O-",
        stdId:129
    }
];

function createtable(arr){
    let result='';
    arr.forEach((std,i)=>{
        result+=`<tr id="${std.stdId}">
        <td>${i+1}</td>
        <td>${std.fname}</td>
        <td>${std.lname}</td>
        <td>${std.email}</td>
        <td>${std.contact}</td>
        <td>${std.bloodGroup}</td>

        <td>
        <button class ="btn btn-sm btn-outline-info" data-id="${std.stdId}" onclick="onEdit(this)">
        <i class ="fa-solid fa-pen-to-square"></i>
        </button>
        </td>

        <td>
        <button class ="btn btn-sm btn-outline-danger" data-id="${std.stdId}" onclick="onRemove(this)">
        <i class ="fa-solid fa-trash"></i>
        </button>
        </td>
        </tr>

    
        `
    })
    student.innerHTML=result;
}
createtable(stdsArr);
function onstdAdd(eve){
    eve.preventDefault();

    let stdObj={
        fname:fnameControl.value,
        lname:lnameControl.value,
        email:emailControl.value,
        contact:contactControl.value,
        bloodGroup:bloodgroupControl.value,
        stdId:crypto.randomUUID()
    }
    console.log(stdObj)
    stdsArr.push(stdObj)
    createtable(stdsArr)
    stdform.reset();
}

// Edit 
function onEdit(ele){
    let Edit_ID=ele.getAttribute('data-id')
    console.log(Edit_ID)
    let Edit_Obj=stdsArr.find(t=>{return t.stdId == Edit_ID;});
    console.log(Edit_Obj)
    
    fnameControl.value =Edit_Obj.fname;
    lnameControl.value =Edit_Obj.lname;
    emailControl.value =Edit_Obj.email;
    contactControl.value =Edit_Obj.contact;
    bloodgroupControl.value =Edit_Obj.bloodGroup;
    
    stdform.setAttribute('edit-id',Edit_ID); 
    submitbtn.classList.add('d-none')
    updatebtn.classList.remove('d-none')
    
}

// update
function onstdUpdate(){
    let update_ID =stdform.getAttribute('edit-id');
    let update_Obj ={
        stdId:update_ID,
        fname:fnameControl.value,
        lname:lnameControl.value,
        email:emailControl.value,
        contact:contactControl.value,
        bloodGroup:bloodgroupControl.value
    }
    let getIndex =stdsArr.findIndex (t=>{
        return t.stdId == update_ID
    })
    stdsArr[getIndex]=update_Obj
    stdform.reset()
    submitbtn.classList.remove('d-none')
    updatebtn.classList.add('d-none')
    stdform.removeAttribute('edit-id')
    console.log(update_Obj)
    
    createtable(stdsArr)
    
}

function onRemove(ele){
    let getConfirm = confirm('Are you sure?')
    if(getConfirm){
        let REMOVE_ID=ele.dataset.id;
        let removeIndex=stdsArr.findIndex(t=> t.stdId == REMOVE_ID)
        stdsArr.splice(removeIndex,1)
        
        // let li=document.getElementById(REMOVE_ID)
        // li.remove()
        createtable(stdsArr);
        
    }
}

stdform.addEventListener('submit',onstdAdd)
updatebtn.addEventListener('click',onstdUpdate)