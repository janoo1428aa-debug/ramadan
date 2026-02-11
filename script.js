let childName = "";

const tasks = [
  {task:"طي الملابس", prompt:"تحدي منسق الأزياء: هل تستطيع جعلها مربعات؟", reward:"اختيار لبسك في الطلعة القادمة"},
  {task:"توزيع المصاحف", prompt:"مهمة خادم القرآن: رتبها لتسهل على الجميع التلاوة.", reward:"أنت من تختار سورة الليلة لنقرأها معاً."},
  {task:"فتح الباب للضيوف", prompt:"مهمة السفير الصغير: أنت اليوم واجهة البيت وصاحب الابتسامة الأولى.", reward:"صلاحية الجلوس في مقعد الكبار بجانب الضيوف والمشاركة في الضيافة."}
  // أضيفي باقي المهام هنا بنفس الطريقة
];

function getRandomTask() {
  const index = Math.floor(Math.random()*tasks.length);
  return tasks[index];
}

function startDay() {
  const input = document.getElementById("childName").value.trim();
  if(!input) { alert("اكتب اسمك أولاً!"); return; }
  childName = input;
  const task = getRandomTask();
  const container = document.getElementById("taskContainer");
  container.innerHTML = `
    <div class="task-card">
      <div class="task-title">المهمة: ${task.task}</div>
      <div class="task-prompt">${task.prompt}</div>
      <div class="task-action">
        <button onclick="completeTask('${task.reward.replace(/'/g,"\\'")}')">تم الإنجاز</button>
      </div>
    </div>
  `;
  document.getElementById("welcomeMessage").textContent = "مرحبًا " + childName + "! حان وقت مهمتك اليومية 🌙✨";
}

function completeTask(reward) {
  const pop = document.getElementById("popMessage");
  pop.style.display = "block";
  pop.textContent = `${childName}, مكافأتك: ${reward}`;
  setTimeout(()=>{pop.style.display="none";},3500);
}