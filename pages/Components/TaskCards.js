function TaskCards() {
  return (`
    <section class='scroller-cards'>
    
      <section class='cards'>
        <header><i class="fa-solid fa-file-circle-plus"></i></header>
        <section id='card-tasks'></section>
      </section>
      
      <section class='cards card-canclled'>
        <header class='cancelled-header'><i class="fa-solid fa-file-circle-xmark" style='color:#ff0000'></i></header>
        <section id='card-cancelled-tasks'></section>
      </section>

      <section class='cards'>
        <header><i class="fa-solid fa-file-circle-check" style='color:#00ff00'></i></header>
        <section id='card-completed'></section>
      </section>

      <section class='cards chat-bot' id="chat-bot">
        <header class='in-progress-header'><i class="fa-solid fa-robot bot-header"></i></header>
        <section>
          <section>
            <div><p id='date-first-entry'></p></div>
            <div><p id='count-all-tasks'></p></div>
            <div><p id='tasks-current'></p></div>
            <div><p id='count-completed-tasks'></p></div>
            <div><p id='count-cancelled-tasks'></p></div>
          </section>
          <section>
            <div><p id="count-athletic"></p></div>
            <div><p id="count-study"></p></div>
            <div><p id="count-school"></p></div>
            <div><p id="count-work"></p></div>
            <div><p id="count-artistic"></p></div>
          
            <div><p id="count-entertainment"></p></div>
            <div><p id="count-cooking"></p></div>
            <div><p id="count-finance"></p></div>
            <div><p id="count-health"></p></div>
            <div><p id="count-travel"></p></div>
          
            <div><p id="count-shopping"></p></div>
            <div><p id="count-chores"></p></div>
            <div><p id="count-social"></p></div>
            <div><p id="count-religious"></p></div>
            <div><p id="count-digital"></p></div>
          </section>
          <section>
            <h1 id='bot-analysis'></h1>
          </section>
        </section>
        <button id='update-bot'>Update</button>
      </section>

    </section> <!-- scroller-cards اینجا بسته می‌شود -->

    <!-- این بخش را از داخل اسکرولر بیرون آوردیم -->
    <section id='section-show-task' class='section-show-task'>
      <button id='btn-close-task'>×</button>
      <div>
        <p id='task-text'></p>
        <h1 id='task-type'>Athletic</h1>
      </div>
      <input id='size-passage' placeholder='passage size...' type='number'>
    </section>
  `);
}
export default TaskCards;