const taskList=document.getElementById("taskList");

const sampleTasks=[
{
name:"Task 1",
description:"Frontend UI",
assignedTo:"John",
dueDate:"2026-05-20",
status:"TODO"
},
{
name:"Task 2",
description:"Backend API",
assignedTo:"David",
dueDate:"2026-05-21",
status:"IN PROGRESS"
},
{
name:"Task 3",
description:"Testing",
assignedTo:"Sara",
dueDate:"2026-05-22",
status:"REVIEW"
},
{
name:"Task 4",
description:"Deployment",
assignedTo:"Mike",
dueDate:"2026-05-23",
status:"DONE"
},
{
name:"Task 5",
description:"Documentation",
assignedTo:"Emma",
dueDate:"2026-05-24",
status:"TODO"
}
];

sampleTasks.forEach(addTaskCard);

document.getElementById("taskForm").addEventListener("submit",function(e){

e.preventDefault();

clearErrors();

let name=document.getElementById("name").value.trim();
let description=document.getElementById("description").value.trim();
let assignedTo=document.getElementById("assignedTo").value.trim();
let dueDate=document.getElementById("dueDate").value;
let status=document.getElementById("status").value;

let valid=true;

if(!name){
showError("nameError","Name required");
valid=false;
}

if(!description){
showError("descriptionError","Description required");
valid=false;
}

if(!assignedTo){
showError("assignedError","AssignedTo required");
valid=false;
}

if(!dueDate){
showError("dateError","Due date required");
valid=false;
}

if(!status){
showError("statusError","Status required");
valid=false;
}

if(valid){

addTaskCard({
name,
description,
assignedTo,
dueDate,
status
});

this.reset();
}

});

function showError(id,msg){
document.getElementById(id).innerText=msg;
}

function clearErrors(){
document.querySelectorAll(".text-danger")
.forEach(e=>e.innerText="");
}

function addTaskCard(task){

taskList.innerHTML+=`
<div class="col-md-4">
<div class="card shadow card-task">
<div class="card-body">

<h5>${task.name}</h5>
<p>${task.description}</p>
<p><b>Assigned:</b> ${task.assignedTo}</p>
<p><b>Due:</b> ${task.dueDate}</p>
<p><b>Status:</b> ${task.status}</p>

</div>
</div>
</div>
`;
}