let activeSection = null;
export function dialecticAddTask() {
  const openningAddTask = document.getElementById("openning-add-task");
  const sectionAddTask = document.getElementById("section-add-task");

  openningAddTask.addEventListener("click", () => {
    if (!activeSection) {
      sectionAddTask.style.display = "grid";

      activeSection = "AddTask";
    } else if (activeSection === "AddTask") {
      sectionAddTask.style.display = "none";
      activeSection = null;
    }
  });
}

export function dialecticSetting() {
  const openningSetting = document.getElementById("openning-setting");
  const sectionSetting = document.getElementById("section-setting");

  openningSetting.addEventListener("click", () => {
    if (!activeSection) {
      sectionSetting.style.display = "grid";
      activeSection = "Setting";
    } else if (activeSection === "Setting") {
      sectionSetting.style.display = "none";
      activeSection = null;
    }
  });
  let btnClearAll = document
    .getElementById("btn-clear-all")
    .addEventListener("click", () => {
      localStorage.clear();
      alert("all your informations removed");
      location.reload();
    });
  let mineSection = document.getElementById("components");

  let color = "";
  let savedColor = localStorage.getItem("colorTheme") || "#fa0";
  if (savedColor) {
    color = savedColor;
    document.documentElement.style.setProperty("--colors", color);
  }
  document.getElementById("change-mode").addEventListener("click", () => {
    if (!color) {
      color = "#80f";
    }
    if (color === "#80f") {
      color = "#fa0";
    } else if (color === "#fa0") {
      color = "#fae";
    } else if (color === "#fae") {
      color = "#aaf";
    } else if (color === "#aaf") {
      color = "#48f";
    } else if (color === "#48f") {
      color = "#f33";
    } else if (color === "#f33") {
      color = "#fa0";
    }

    document.documentElement.style.setProperty("--colors", color);
    localStorage.setItem("colorTheme", color);
    if (color) {
      localStorage.setItem("colorTheme", color);
    }
  });
}
export function dialecticProfile() {
  const openningProfile = document.getElementById("openning-profile");
  const sectionProfile = document.getElementById("section-profile");

  openningProfile.addEventListener("click", () => {
    if (!activeSection) {
      sectionProfile.style.display = "grid";
      activeSection = "Profile";
    } else if (activeSection === "Profile") {
      sectionProfile.style.display = "none";
      activeSection = null;
    }
  });
}

export function dialecticUserName() {
  let errorBox = document.getElementById("error-box");
  let userName = document.getElementById("user-name");

  let getUserName = localStorage.getItem("userName") || "";
  if (getUserName) {
    userName.textContent = getUserName;
  }

  if (!userName.textContent) {
    userName.textContent =
      "User" + Math.floor((Math.random() + Math.random()) * 1000);
  }
  let confirmName = document.getElementById("confirm-name");
  let enteredName = document.getElementById("enter-name");
  confirmName.addEventListener("click", () => {
    if (enteredName.value && enteredName.value.length <= 18) {
      userName.textContent = enteredName.value;
      localStorage.setItem("userName", enteredName.value);
    } else if (!enteredName.value) {
      errorBox.style.display = "flex";
      setTimeout(() => {
        errorBox.style.display = "none";
      }, 1500);
    } else {
      errorBox.style.display = "flex";
      setTimeout(() => {
        errorBox.style.display = "none";
      }, 1000);
    }
  });
}
export function dialecticAvatar() {
  const chooseAvatar = document.getElementById("choose-avatar");
  const userAvatar = document.getElementById("user-avatar");
  const avatarFile = document.getElementById("avatar-file");

  let savedImage = localStorage.getItem("userAvatar");
  if (savedImage) {
    userAvatar.innerHTML = `<img src='${savedImage}'>`;
  }
  chooseAvatar.addEventListener("click", () => {
    avatarFile.click();
  });
  avatarFile.addEventListener("change", () => {
    let file = avatarFile.files[0];
    if (file) {
      let reader = new FileReader();
      reader.readAsDataURL(file);
      reader.addEventListener("load", () => {
        let imageData = reader.result;

        userAvatar.innerHTML = `<img src='${imageData}'>`;
        localStorage.setItem("userAvatar", imageData);
      });
    }
  });
}
/*=================== CHANGE LANGUAGE ====================*/
const languages = {
  en: {
    settings: "settings",
    addTask: "add task",
  },
  fa: {
    setting: "تنظیمات",
    addTask: "افزودن وظیفه",
  },
};
/*=================== CREAT TASK ====================*/

export function creatTask() {
  const arrivalTimeMillisecond = new Date().getTime();
  const arrivalTimeHourse = arrivalTimeMillisecond / (1000 * 60 * 60);
  let allTasks = {/**/};
  let tasksObject = {/**/};
  let cancelledObjectTasks = {/**/};
  let completedObject = {/**/};
  let savedTaskObject = JSON.parse(localStorage.getItem("tasksObject"));
  if (savedTaskObject) {
    tasksObject = savedTaskObject;
  }
  const cancelledTasksCard = document.getElementById("card-cancelled-tasks");

  let savedcancelledObjectTasks = JSON.parse(
    localStorage.getItem("cancelledObjectTasks"),
  );
  const savedAllTasks = JSON.parse(localStorage.getItem("allTasks"));
  if (savedAllTasks) {
    allTasks = savedAllTasks;
  }

  if (savedcancelledObjectTasks) {
    cancelledObjectTasks = savedcancelledObjectTasks;
  }
  for (let key in tasksObject) {
    let dateEveryTask = tasksObject[key].enteredTimeH;
    if (
      arrivalTimeHourse >=
      tasksObject[key].hoursSinceTaskCreated + dateEveryTask
    ) {
      cancelledObjectTasks[key] = tasksObject[key];
      delete tasksObject[key];
    }
  }

  if (tasksObject) {
    localStorage.setItem("tasksObject", JSON.stringify(tasksObject));
  }

  if (cancelledObjectTasks) {
    cancelledTasksCard.innerHTML = "";
    for (let key in cancelledObjectTasks) {
      cancelledTasksCard.innerHTML += `
        <div class='task' style='border:0.3vw solid #a00; box-shadow: 0 0 2vw #a00'>
            
            
            <section>
              <p>${cancelledObjectTasks[key].enteredName}</p>
              <div>
                <time style='color:#f00'>${cancelledObjectTasks[key].enteredTimeH}h</time>
                <time style='color:#f00'>${cancelledObjectTasks[key].timeCreatedTask}</time>
              </div>
            </section>
            <div>
              <h6></h6>
              <button class='show-task' data-name="${cancelledObjectTasks[key].enteredName}" style='border:0.3vw solid #a00;'><i class="fa-solid fa-eye" style='color:#a00'></i></button>
              
              
            </div>
          </div>
        `;
    }
  }
  if (cancelledObjectTasks && cancelledObjectTasks !== {}) {
    localStorage.setItem(
      "cancelledObjectTasks",
      JSON.stringify(cancelledObjectTasks),
    );
  }
  let savedCompleteadTasksObject = JSON.parse(
    localStorage.getItem("completedObject"),
  );
  if (savedCompleteadTasksObject) {
    completedObject = savedCompleteadTasksObject;
  }
  const completedTasksCard = document.getElementById("card-completed");
  if (completedObject) {
    completedTasksCard.innerHTML = "";
    for (let key in completedObject) {
      completedTasksCard.innerHTML += `
        <div class='task' style='border:0.3vw solid #0a0; box-shadow: 0 0 2vw #0a0'>
            
            
            <section>
              <p>${completedObject[key].enteredName}</p>
              <div>
                <time style='color:#0f0'>${completedObject[key].enteredTimeH}h</time>
                <time style='color:#0f0'>${completedObject[key].timeCreatedTask}</time>
              </div>
            </section>
            <div>
              <h6></h6>
                      
              <button class='show-task' data-name="${completedObject[key].enteredName}"><i class="fa-solid fa-eye" style='color:var(--colors)'></i></button>
            
            </div>
          </div>
        `;
    }
  }

  let cardTasks = document.getElementById("card-tasks");
  savedTaskObject = JSON.parse(localStorage.getItem("tasksObject"));
  if (savedTaskObject) {
    tasksObject = savedTaskObject;
    for (let key in tasksObject) {
      cardTasks.innerHTML += `
        
          <div class='task'>
            
            
            <section>
              <p>${tasksObject[key].enteredName}</p>
              <div>
                <time>${tasksObject[key].enteredTimeH}h</time>
                <time>${tasksObject[key].timeCreatedTask}</time>
              </div>
            </section>
            <div>
              <button class='delete-task' data-name="${tasksObject[key].enteredName}"><i class="fa-solid fa-trash"></i></button>
              
              <button class='show-task' data-name="${tasksObject[key].enteredName}"><i class="fa-solid fa-eye" style='color:var(--colors)'></i></button>
            
              <button class='done-task' data-name="${tasksObject[key].enteredName}"><i class="fa-solid fa-circle-check" style='color:#0f0'></i></button>
            
            </div>
          </div>
        `;
    }
  }

  let btnConfirm = document.getElementById("confirm-creat-task");

  btnConfirm.addEventListener("click", () => {
    
    let dateTaskD = document.getElementById("import-date-task-day");
    let entredTimeD = 0;
    if (dateTaskD.value) {
      entredTimeD = Number(dateTaskD.value) * 24;
    }
    
    let nameTask = document.getElementById("import-name-task");
    let dateTaskH = document.getElementById("import-date-task");
    let selfTask = document.getElementById("import-self-task");
    let typeTask = document.getElementById("import-type-task");
    
    if (nameTask.value && selfTask.value && typeTask.value) {
      
      if (entredTimeD || dateTaskH.value) {
        
        const enteredName = nameTask.value;
        nameTask.value = "";
        let enteredTimeH = Number(dateTaskH.value);
        enteredTimeH += entredTimeD;
        dateTaskH.value = "";
        const enteredType = typeTask.value;
        typeTask.value = "";
        const msSinceTaskCreated = new Date().getTime();
        const timeCreatedTask = new Date().toLocaleString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          hourCycle: "h23",
        });

        const hoursSinceTaskCreated = msSinceTaskCreated / (1000 * 60 * 60);

        savedTaskObject = JSON.parse(localStorage.getItem("tasksObject"));
        if (savedTaskObject) {
          tasksObject = savedTaskObject;
        }

        const enteredTask = selfTask.value;
        selfTask.value = "";
        allTasks[enteredName] = {
          enteredName,
          enteredTimeH,
          enteredTask,
          enteredType,
          hoursSinceTaskCreated,
          timeCreatedTask,
        };
        tasksObject[enteredName] = {
          enteredName,
          enteredTimeH,
          enteredTask,
          enteredType,
          hoursSinceTaskCreated,
          timeCreatedTask,
        };
        if (tasksObject) {
          localStorage.setItem("tasksObject", JSON.stringify(tasksObject));
        }
        if (allTasks) {
          localStorage.setItem("allTasks", JSON.stringify(allTasks));
        }

        cardTasks.innerHTML = "";
        for (let key in tasksObject) {
          cardTasks.innerHTML += `
        <div class='task'>
            
            
            <section>
              <p>${tasksObject[key].enteredName}</p>
              
              <div>
                <time>${tasksObject[key].enteredTimeH}h</time>
                <time>${tasksObject[key].timeCreatedTask}</time>
              </div>
              
            </section>
            <div>
              <button class='delete-task' data-name="${tasksObject[key].enteredName}"><i class="fa-solid fa-trash"></i></button>
              <button class='show-task' data-name="${tasksObject[key].enteredName}"><i class="fa-solid fa-eye" style='color:var(--colors)'></i></button>
              <button class='done-task' data-name="${tasksObject[key].enteredName}"><i class="fa-solid fa-circle-check" style='color:#0f0'></i></button>
            </div>
          </div>
        `;
        }
      }
    }
  });

  // مدیریت رویدادهای دکمه‌ها با Event Delegation
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    // ۱. دکمه مشاهده (Show)
    if (btn.classList.contains("show-task")) {
      let name = btn.dataset.name;
      document.getElementById("task-text").textContent =
        allTasks[name].enteredTask;

      document.getElementById("section-show-task").style.display = "flex";

      document.getElementById("task-type").textContent =
        allTasks[name].enteredType;
      document
        .getElementById("btn-close-task")
        .addEventListener("click", () => {
          document.getElementById("section-show-task").style.display = "none";
        });
    }

    // ۲. دکمه حذف (Delete)
    if (btn.classList.contains("delete-task")) {
      const name = btn.dataset.name;
      if (Object.keys(tasksObject).length > 0) {
        cancelledObjectTasks[name] = tasksObject[name];
        localStorage.setItem(
          "cancelledObjectTasks",
          JSON.stringify(cancelledObjectTasks),
        );
        delete tasksObject[name];
        localStorage.setItem("tasksObject", JSON.stringify(tasksObject));
        location.reload();
      }
    }

    // ۳. دکمه تیک (Done)
    if (btn.classList.contains("done-task")) {
      const name = btn.dataset.name;
      if (Object.keys(tasksObject).length > 0) {
        completedObject[name] = tasksObject[name];
        localStorage.setItem(
          "completedObject",
          JSON.stringify(completedObject),
        );
        delete tasksObject[name];
        localStorage.setItem("tasksObject", JSON.stringify(tasksObject));
        location.reload();
      }
    }
  });
  let importSizePassage = document.getElementById("size-passage");
  importSizePassage.addEventListener("input", () => {
    if (importSizePassage.value > 0 && importSizePassage.value < 6) {
      document.getElementById("task-text").style.fontSize =
        `${importSizePassage.value}vw`;
    } else {
      Swal.fire({
        title: "invalid input!",
        text: "You can use the numbers 1 through 8",
        icon: "error",
        width: "300px",
        padding: "1em",
        background: "#111",
        color: "#999",
        showConfirmButton: false,
        timer: 2000,
        customClass: {
          title: "my-swal-title", // کلاس برای عنوان
          popup: "my-swal-popup",
        },
      });
      importSizePassage.value = "";
    }
  });
  function fillip(cancelled, completed) {
    cancelled = Object.keys(cancelled).length;

    completed = Object.keys(completed).length;

    let score = Number(completed) * 10 - Number(cancelled) * 10;

    document.getElementById("score-tag").textContent = score + "🏆";
    let stars = 0;
    if (score < 100) {
      stars = 1;
    }
    if (score >= 100) {
      stars = 1;
    }
    if (score >= 200) {
      stars = 2;
    }
    if (score >= 300) {
      stars = 3;
    }
    if (score >= 400) {
      stars = 4;
    }
    if (score >= 500) {
      stars = 5;
    }
    if (score >= 600) {
      stars = 6;
    }
    if (score >= 700) {
      stars = 7;
    }
    let finallyStars = "⭐".repeat(stars);
    if (stars === 8) {
      document.getElementById("stars-tag").innerHTML =
        '<p class="user-stars">⭐⭐⭐⭐<br>⭐⭐⭐⭐</p>';
    }
    if (stars === 7) {
      document.getElementById("stars-tag").innerHTML =
        '<h1 class="user-stars">⭐⭐⭐<br>⭐⭐⭐⭐</h1>';
    }
    if (stars === 6) {
      document.getElementById("stars-tag").innerHTML =
        '<h1 class="user-stars">⭐⭐<br>⭐⭐⭐⭐</h1>';
    }
    if (stars === 5) {
      document.getElementById("stars-tag").innerHTML =
        '<h1 class="user-stars">⭐⭐<br>⭐⭐⭐</h1>';
    }
    if (stars === 4) {
      document.getElementById("stars-tag").innerHTML =
        '<h1 class="user-stars">⭐⭐<br>⭐⭐</h1>';
    }
    if (stars === 3) {
      document.getElementById("stars-tag").innerHTML =
        '<h1 class="user-stars">⭐<br>⭐⭐</h1>';
    }
    if (stars === 2) {
      document.getElementById("stars-tag").innerHTML =
        '<h1 class="user-stars">⭐⭐</h1>';
    }
    if (stars === 1) {
      document.getElementById("stars-tag").innerHTML =
        '<h1 class="user-stars">⭐</h1>';
    }
    document.getElementById("user-sign").src = `images/level-${stars}.webp`;
  }
  fillip(cancelledObjectTasks, completedObject);

  function systemEntryDate(allTasks, cancelled, completed) {
    //DATE FIRST ENTRLY
    let dateFirstEntry = new Date().toLocaleString("en-GB", {
      second: "2-digit",
      minute: "2-digit",
      hour: "2-digit",
      hourCycle: "h23",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    let savedDateFirstEntry = localStorage.getItem("dateFirstEntry");
    if (savedDateFirstEntry) {
      dateFirstEntry = savedDateFirstEntry;
    }
    if (dateFirstEntry) {
      localStorage.setItem("dateFirstEntry", dateFirstEntry);
    }
    document.getElementById("date-first-entry").textContent =
      "entry : " + dateFirstEntry;
    //ALL TASKS
    document.getElementById("count-all-tasks").textContent =
      "all of tasks : " + Object.keys(allTasks).length;
    //ALL COMPLETED TASKS
    document.getElementById("count-completed-tasks").textContent =
      "completed tasks : " + Object.keys(completed).length;
    //ALL CANCELLED TASKS
    document.getElementById("count-cancelled-tasks").textContent =
      "cancelled tasks : " + Object.keys(cancelled).length;
    //ALL TASKS FLOW
    document.getElementById("tasks-current").textContent =
      "tasks current : " + Object.keys(tasksObject).length;
    //ATHLETIC ACTIVITIES
    let athletic = 0;
    let study = 0;
    let school = 0;
    let work = 0;
    let artistic = 0;
    let entertainment = 0;
    let cooking = 0;
    let finance = 0;
    let health = 0;
    let travel = 0;
    let shopping = 0;
    let chores = 0;
    let social = 0;
    let religious = 0;
    let digital = 0;

    for (let key in completed) {
      let type = completed[key].enteredType;
      if (type === "athletic") {
        athletic += 1;
      } else if (type === "study") {
        study += 1;
      } else if (type === "school") {
        school += 1;
      } else if (type === "work") {
        work += 1;
      } else if (type === "artistic") {
        artistic += 1;
      } else if (type === "entertainment") {
        entertainment += 1;
      } else if (type === "cooking") {
        cooking += 1;
      } else if (type === "finance") {
        finance += 1;
      } else if (type === "health") {
        health += 1;
      } else if (type === "travel") {
        travel += 1;
      } else if (type === "shopping") {
        shopping += 1;
      } else if (type === "chores") {
        chores += 1;
      } else if (type === "social") {
        social += 1;
      } else if (type === "religious") {
        religious += 1;
      } else if (type === "digital") {
        digital += 1;
      }
    }
    document.getElementById("count-athletic").textContent =
      "Athletic⚽️ (Done) : " + athletic;
    document.getElementById("count-study").textContent =
      "Study📚 (Done) : " + study;
    document.getElementById("count-school").textContent =
      "school👩‍🎓 (Done) : " + school;
    document.getElementById("count-work").textContent =
      "work👨‍💼 (Done) : " + work;
    document.getElementById("count-artistic").textContent =
      "artistic🎭 (Done) : " + artistic;
    document.getElementById("count-entertainment").textContent =
      "entertainment🎮 (Done) : " + entertainment;
    document.getElementById("count-cooking").textContent =
      "cooking🍳 (Done) : " + cooking;
    document.getElementById("count-finance").textContent =
      "finance💰 (Done) : " + finance;
    document.getElementById("count-health").textContent =
      "health🏥 (Done) : " + health;
    document.getElementById("count-travel").textContent =
      "travel✈️ (Done) : " + travel;
    document.getElementById("count-shopping").textContent =
      "shopping🛒 (Done) : " + shopping;
    document.getElementById("count-chores").textContent =
      "chores🧹 (Done) : " + chores;
    document.getElementById("count-social").textContent =
      "social👥 (Done) : " + social;
    document.getElementById("count-religious").textContent =
      "religious🕌 (Done) : " + religious;
    document.getElementById("count-digital").textContent =
      "digital💻 (Done) : " + digital;

    let arrayActivities = [
      { name: "ورزشی", count: athletic },
      { name: "درسی و مطالعه", count: study },
      { name: "مدرسه ای", count: school },
      { name: "کاری", count: work },
      { name: "کارهای هنری", count: artistic },
      { name: "سرگرمی", count: entertainment },
      { name: "آشپزی", count: cooking },
      { name: "امور مالی", count: finance },
      { name: "درمانی", count: health },
      { name: "مسافرت و تفریج", count: travel },
      { name: "خرید و کار های فروشگاهی", count: shopping },
      { name: "روزمره", count: chores },
      { name: "اجتماعی و ارتباط گرفتن با دیگران", count: social },
      { name: "مذهبی", count: religious },
      { name: "دیجیتالی", count: digital },
    ];
    let maxCount = Math.max(...arrayActivities.map((item) => item.count));
    if (maxCount > 0) {
      let maxActivity = arrayActivities.filter(
        (item) => item.count === maxCount,
      );
      let minCount = Math.min(...arrayActivities.map((item) => item.count));
      let minActivity = arrayActivities.filter(
        (item) => item.count === minCount,
      );
      let maxNames = maxActivity.map((item) => item.name).join(" و ");
      let minNames = minActivity.map((item) => item.name).join(" و ");
      document.getElementById("bot-analysis").textContent =
        `شما بیشترین زمان خود را صرف کارهای ${maxNames} کرده‌اید. تاکنون ${maxCount} مورد از این کارها را انجام داده‌اید. شما زمان کمتری را صرف کارهای ${minNames} می‌کنید.`;
    } else {
      document.getElementById("bot-analysis").textContent =
        "آنالیز فعالیت های شما...";
    }
  }
  systemEntryDate(allTasks, cancelledObjectTasks, completedObject);
  document.getElementById("update-bot").addEventListener("click", () => {
    systemEntryDate(allTasks, cancelledObjectTasks, completedObject);
  });
}

export function dateNowShow() {
  function update() {
    let now = new Date();
    let date = now.toLocaleString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    let clock = now.toLocaleString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    document.getElementById("date-now-show").innerHTML = `
      <h1>${date}</h1>
      <h1>${clock}</h1>
    `;
  }
  update();
  setInterval(update, 1000);
}
