 const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");

    let editingLi = null;

    addBtn.addEventListener("click", addOrUpdateTask);

    function addOrUpdateTask(){
      const taskText = taskInput.value.trim();
      if(taskText === "") {
        alert("please enter a list");
             return;
      }
 

      if(editingLi){
        editingLi.querySelector(".task").textContent = taskText;
        editingLi = null;
        addBtn.textContent = "Add";
      } else {
        const li = document.createElement("li");
        li.innerHTML = `
          <span class="task">${taskText}</span>
          <div class="actions">
            <button class="edit">Edit</button>
            <button class="delete">Delete</button>
          </div>
        `;

        li.querySelector(".task").addEventListener("click",()=>{
          li.classList.toggle("completed");
        });

        li.querySelector(".edit").addEventListener("click",()=>{
          taskInput.value = li.querySelector(".task").textContent;
          taskInput.focus();
          editingLi = li;
          addBtn.textContent = "Update";
        });

        li.querySelector(".delete").addEventListener("click",()=>{
          li.remove();
        });

        taskList.appendChild(li);
      }
      taskInput.value = "";
    }