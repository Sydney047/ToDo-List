import './style.css';

const categoryHolder = document.querySelector(".content");
const dialog = document.querySelector("#dialog");
const btn = document.querySelector("#addBtn");
const cancelBtn = document.querySelector("#cancel");
const confirmBtn = document.querySelector("#confirm");

function toDo() {
    this.title;
    this.due;
    this.priority;
    this.description;
}

function storeToDo(titl, du, priorit, descriptio){
    let to_do = new toDo();
    to_do.title = titl;
    to_do.due = du;
    to_do.priority = priorit;
    to_do.description = descriptio;

    postToDo(to_do);
}
function postToDo(item){
    let div = document.createElement("div");
    let title = document.createElement("h3");
    let due = document.createElement("p");
    let priority = document.createElement("p");
    let description = document.createElement("p");
    let divCloseBtn = document.createElement("button");
    let taskCompleteBtn = document.createElement("button");
    let sideTask = document.createElement('ul');
    let side = document.createElement('input');
    let toDoButton = document.createElement("button");

    div.classList.add("div");
    divCloseBtn.className = 'divClose';
    taskCompleteBtn.className = 'taskComplete';
    toDoButton.className = 'miniTaskAddBtn';
    
    side.type = 'text';
    side.placeholder = 'Enter Mini Task';
    title.textContent = item.title;
    due.textContent = item.due;
    priority.textContent = item.priority;
    description.textContent = item.description;
    divCloseBtn.textContent = '\u2718';
    taskCompleteBtn.textContent = '\u2713';
    description.className = 'description';
    toDoButton.textContent = '\uFF0B';

    divCloseBtn.addEventListener('click', ()=>{
        div.remove();
    });

    taskCompleteBtn.addEventListener('click', ()=>{
        div.setAttribute('style','background-color: #195042; opacity: .7;');
        title.setAttribute('style','text-decoration: line-through; opacity: .6;');
        side.setAttribute('style','background-color: #195042; opacity: .7;');
        toDoButton.remove();
        taskCompleteBtn.remove();
        div.remove();
        categoryHolder.appendChild(div);
    })

    toDoButton.addEventListener('click', ()=>{
        let checkBox = document.createElement('input');
        let deleteBtn = document.createElement('button');
        let mini = document.createElement('li');

        checkBox.type = 'checkbox';
        deleteBtn.textContent = '\u2718';
        mini.textContent = side.value;
        side.value = '';

        deleteBtn.setAttribute( 'style', 'margin-left: 1ch; border-radius: 20%; background-color: #e5d2b8; color: #e51a4c; border: none;' );

        checkBox.addEventListener('click', ()=>{
            if (checkBox.checked) {
                mini.setAttribute('style','text-decoration: line-through; opacity: .4;');
            } else {
                mini.setAttribute('style','text-decoration: none; opacity: 1;');
            }  
        });

        deleteBtn.addEventListener('click', ()=>{
            sideTask.removeChild(mini);
        })

        mini.prepend(checkBox);
        mini.appendChild(deleteBtn);
        sideTask.appendChild(mini);
    })

    div.append(title, due, priority, description, divCloseBtn, taskCompleteBtn, side, toDoButton, sideTask);
    categoryHolder.prepend(div);  
}

function clear (input1, input2, input3, input4) {
    input1.value = '';
    input2.value = '';
    input3.value = '';
    input4.value = '';
}

btn.addEventListener('click', ()=>{
    dialog.showModal()
});

confirmBtn.addEventListener('click', ()=>{
    let title = document.querySelector("#title");
    let due = document.querySelector("#due");
    let priority = document.querySelector("#priority");
    let description = document.querySelector("#description");

    storeToDo(title.value, due.value, priority.value, description.value);
    clear(title, due, priority, description);
    
    dialog.close();
})

cancelBtn.addEventListener('click', ()=>{
    dialog.close()
});