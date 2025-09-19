const tasks = document.querySelectorAll('.task');
let currentTask = 0;

function showTask(index) {
  tasks.forEach((task, i) => {
    task.classList.toggle('active', i === index);
  });
  currentTask = index;

  // Scroll instantly to top when switching tasks
  window.scrollTo(0, 0);
}

function goToTask(index) {
  if (index >= 0 && index < tasks.length) {
    showTask(index);
  }
}

document.querySelectorAll('.next-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentTask < tasks.length - 1) {
      showTask(currentTask + 1);
    }
  });
});

document.querySelectorAll('.prev-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentTask > 0) {
      showTask(currentTask - 1);
    }
  });
});
