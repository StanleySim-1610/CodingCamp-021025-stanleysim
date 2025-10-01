
const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("date-input");
const todoTable = document.getElementById("todo-table");
const deleteAllBtn = document.getElementById("delete-all");
const filterSelect = document.getElementById("filter");


form.addEventListener("submit", function (e) {
  e.preventDefault();

  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (task === "" || date === "") return;

 
  if (todoTable.rows.length === 1 && todoTable.rows[0].cells[0].colSpan === 4) {
    todoTable.innerHTML = "";
  }


  const row = todoTable.insertRow();

  const taskCell = row.insertCell(0);
  taskCell.textContent = task;

  const dateCell = row.insertCell(1);
  dateCell.textContent = date;

  const statusCell = row.insertCell(2);
  statusCell.textContent = "Pending";
  statusCell.classList.add("status");

  const actionCell = row.insertCell(3);


  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Done";
  completeBtn.className = "action-btn complete-btn";
  completeBtn.onclick = () => {
    statusCell.textContent = "Completed";
    statusCell.style.color = "#2ea043";
    row.dataset.status = "completed";
  };


  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.className = "action-btn delete-btn";
  deleteBtn.onclick = () => {
    row.remove();
    checkEmptyTable();
  };

  actionCell.appendChild(completeBtn);
  actionCell.appendChild(deleteBtn);


  row.dataset.status = "pending";


  taskInput.value = "";
  dateInput.value = "";
});


function checkEmptyTable() {
  if (todoTable.rows.length === 0) {
    todoTable.innerHTML = `
      <tr>
        <td colspan="4" style="text-align:center; color:gray;">No task found</td>
      </tr>
    `;
  }
}


deleteAllBtn.addEventListener("click", () => {
  todoTable.innerHTML = `
    <tr>
      <td colspan="4" style="text-align:center; color:gray;">No task found</td>
    </tr>
  `;
});


filterSelect.addEventListener("change", applyFilter);

function applyFilter() {
  const filter = filterSelect.value;
  const rows = todoTable.getElementsByTagName("tr");

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (row.dataset.status === undefined) continue; // skip row "No task found"

    if (filter === "all") {
      row.style.display = "";
    } else if (filter === "completed" && row.dataset.status !== "completed") {
      row.style.display = "none";
    } else if (filter === "pending" && row.dataset.status !== "pending") {
      row.style.display = "none";
    } else {
      row.style.display = "";
    }
  }
}


function testJS() {
  alert("Javascript Sukses!");
}
