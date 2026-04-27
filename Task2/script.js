// script.js

let count = 0;

function addTask(){

let task = document.getElementById("taskInput").value;
let date = document.getElementById("taskDate").value;

if(task === "" || date === ""){
alert("Enter task and date");
return;
}

let li = document.createElement("li");

li.innerHTML = `
<div class="task-text">
<strong>${task}</strong>
<small>Due: ${date}</small>
</div>
<button class="delete" onclick="removeTask(this)">
<i class="fa-solid fa-trash"></i>
</button>
`;

document.getElementById("taskList").appendChild(li);

count++;
document.getElementById("count").innerText = count;

document.getElementById("taskInput").value="";
document.getElementById("taskDate").value="";
}

function removeTask(btn){
btn.parentElement.remove();
count--;
document.getElementById("count").innerText = count;
}

document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let message = document.getElementById("message").value;
let msg = document.getElementById("msg");

if(name==="" || email==="" || message===""){
msg.innerHTML="Please fill all fields";
msg.style.color="yellow";
}
else{
msg.innerHTML="Message Sent Successfully!";
msg.style.color="#00ff99";
this.reset();
}

});