const form = document.getElementById("todoForm") as HTMLFormElement;
const input = document.getElementById("taskInput") as HTMLInputElement;
const list = document.getElementById("taskList") as HTMLUListElement;

form.addEventListener("submit", function(e){
    e.preventDefault();

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = input.value;

    // complete toggle
    span.addEventListener("click", ()=>{
        span.classList.toggle("completed");
    });

    const btnGroup = document.createElement("div");
    btnGroup.className = "btn-group";

    // EDIT icon
    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';

    editBtn.addEventListener("click", ()=>{
        const newTask = prompt("Edit task", span.textContent);
        if(newTask){
            span.textContent = newTask;
        }
    });

    // DELETE icon
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';

    deleteBtn.addEventListener("click", ()=>{
        list.removeChild(li);
    });

    btnGroup.appendChild(editBtn);
    btnGroup.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(btnGroup);

    list.appendChild(li);

    input.value="";
});