const form=document.getElementById('task-form');
const input=document.getElementById('task-input');
const taskList=document.getElementById('task-list');
const emptyState=document.getElementById('empty-state');
const filterButtons=document.querySelectorAll('.filter-btn');
const clearCompleted=document.getElementById('clear-completed');

let filter='all';
let tasks=JSON.parse(localStorage.getItem('tasks')||'[]');

function saveTasks(){localStorage.setItem('tasks',JSON.stringify(tasks));}

function renderTasks(){
  taskList.innerHTML='';
  const filtered=tasks.filter(task=>{
    if(filter==='active') return !task.completed;
    if(filter==='completed') return task.completed;
    return true;
  });

  emptyState.style.display=filtered.length?'none':'block';

  filtered.forEach(task=>{
    const li=document.createElement('li');
    li.className=`task ${task.completed?'completed':''}`;
    li.innerHTML=`
      <div class="task-left">
        <input type="checkbox" ${task.completed?'checked':''} aria-label="Toggle task completion" />
        <span class="task-text">${task.text}</span>
      </div>
      <button class="delete-btn">Delete</button>
    `;
    li.querySelector('input').addEventListener('change',()=>{
      task.completed=!task.completed;
      saveTasks();
      renderTasks();
    });
    li.querySelector('.delete-btn').addEventListener('click',()=>{
      tasks=tasks.filter(t=>t.id!==task.id);
      saveTasks();
      renderTasks();
    });
    taskList.appendChild(li);
  });
}

form.addEventListener('submit',e=>{
  e.preventDefault();
  const text=input.value.trim();
  if(!text) return;
  tasks.unshift({id:Date.now(),text,completed:false});
  input.value='';
  saveTasks();
  renderTasks();
});

filterButtons.forEach(btn=>{
  btn.addEventListener('click',()=>{
    filterButtons.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    filter=btn.dataset.filter;
    renderTasks();
  });
});

clearCompleted.addEventListener('click',()=>{
  tasks=tasks.filter(task=>!task.completed);
  saveTasks();
  renderTasks();
});

renderTasks();