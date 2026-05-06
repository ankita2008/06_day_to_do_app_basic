function addTask(){
  let input = document.getElementById("taskInput");
  let task = input.value.trim();

  if(task === "") return;

  let li = document.createElement("li");

  li.innerHTML = `
    <span>${task}</span>
    <button class="delete" onclick="this.parentElement.remove()">✖</button>
  `;

  document.getElementById("taskList").appendChild(li);
  input.value="";
}

document.getElementById("taskInput").addEventListener("keypress", function(e){
  if(e.key === "Enter"){
    addTask();
  }
});