function saveTask() {
  let title = document.getElementById("title").value.trim();
  let desc = document.getElementById("desc").value.trim();

  if (title === "" || desc === "") {
    alert("Please fill out all fields");
    return;
  }

  let taskDiv = document.createElement("div");
  taskDiv.className = "task";

  taskDiv.innerHTML = `
    <div>${title}</div>
    <div>${desc}</div>
    <button class="delete-btn" onclick="deleteTask(this)">X</button>
  `;

  document.getElementById("taskList").appendChild(taskDiv);

  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";
}

function deleteTask(btn) {
  btn.parentElement.remove();
}
